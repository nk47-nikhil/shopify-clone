/* shopify-data-loader.js
   Fetches store/checkout data from Turso DB via /api/query proxy.
   Builds STORES_DATA dynamically, keeping hardcoded data as fallback. */

(function () {
  'use strict';

  async function tursoQuery(sql) {
    const body = { requests: [
      { type: 'execute', stmt: { sql } },
      { type: 'close' }
    ]};
    const isLocal = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.hostname.endsWith('.local');
    const hasLocalCreds = typeof TURSO_URL !== 'undefined' && TURSO_URL && typeof TURSO_TOKEN !== 'undefined' && TURSO_TOKEN;
    const endpoint = (isLocal && hasLocalCreds)
      ? TURSO_URL.replace('libsql://', 'https://') + '/v2/pipeline'
      : '/api/query';
    const headers = { 'Content-Type': 'application/json' };
    if (isLocal && hasLocalCreds) {
      headers['Authorization'] = 'Bearer ' + TURSO_TOKEN;
    }
    const r = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    const res = j.results[0].response.result;
    const cols = res.cols.map(c => c.name);
    return res.rows.map(row => {
      const obj = {};
      row.forEach((cell, i) => { obj[cols[i]] = cell.value; });
      return obj;
    });
  }

  async function loadShopifyFromTurso() {
    try {
      const [stores, checkouts, orders, dateRanges] = await Promise.all([
        tursoQuery('SELECT * FROM shopify_stores ORDER BY id'),
        tursoQuery('SELECT * FROM shopify_checkouts ORDER BY id'),
        tursoQuery('SELECT * FROM shopify_orders ORDER BY id DESC').catch(() => []),
        tursoQuery('SELECT * FROM shopify_store_date_ranges ORDER BY id').catch(() => [])
      ]);

      if (!stores.length) {
        console.log('[Turso] No shopify stores found, using fallback.');
        return;
      }

      /* group checkouts and orders by store_id */
      const checkoutsByStore = {};
      checkouts.forEach(c => {
        (checkoutsByStore[c.store_id] = checkoutsByStore[c.store_id] || []).push(c);
      });

      const ordersByStore = {};
      orders.forEach(o => {
        (ordersByStore[o.store_id] = ordersByStore[o.store_id] || []).push({
          id: parseInt(o.id, 10),
          orderCode: o.order_code,
          date: o.date_label || '',
          customer: o.customer || '',
          channel: o.channel || 'Online Store',
          total: o.total || '₹ 0.00',
          paymentStatus: o.payment_status || 'Payment pending',
          fulfillmentStatus: o.fulfillment_status || 'Unfulfilled',
          items: o.items || '1 item',
          hasItemDropdown: false,
          deliveryStatus: o.delivery_status || '',
          deliveryMethod: o.delivery_method || 'Free shipping',
          tags: o.tags || 'releasit_cod_form',
          isVoided: Number(o.is_voided) === 1,
          hasAlert: Number(o.is_voided) !== 1
        });
      });

      const dateRangesByStore = {};
      dateRanges.forEach(r => {
        (dateRangesByStore[r.store_id] = dateRangesByStore[r.store_id] || []).push({
          id: parseInt(r.id, 10),
          rangeKey: r.range_key || '',
          rangeLabel: r.range_label || '',
          startDate: r.start_date || '',
          endDate: r.end_date || '',
          daysCount: parseInt(r.days_count, 10) || 30,
          ordersCount: parseInt(r.orders_count, 10) || 0,
          sessionsCount: r.sessions_count || '',
          totalSales: r.total_sales || '',
          conversionRate: r.conversion_rate || ''
        });
      });

      const newData = {};
      stores.forEach(s => {
        const storeCheckouts = checkoutsByStore[s.id] || [];
        const storeOrders = ordersByStore[s.id] || [];
        const storeDateRanges = dateRangesByStore[s.id] || [];
        let customerPool = [];
        try { customerPool = JSON.parse(s.customer_pool || '[]'); } catch(e) { customerPool = []; }

        newData[s.id] = {
          id: parseInt(s.id),
          name: s.name,
          tagline: s.tagline || '',
          period: s.period || 'Last 60 days',
          productPrice: parseFloat(s.product_price) || 499,
          totalOrders: parseInt(s.total_orders) || 0,
          sessions: s.sessions || '0',
          totalSales: s.total_sales || '₹ 0',
          totalSalesRaw: parseFloat(s.total_sales_raw) || 0,
          orderCount: Number(parseInt(s.total_orders) || 0).toLocaleString('en-IN'),
          conversionRate: s.conversion_rate || '0%',
          growthSessions: s.growth_sessions || '+0%',
          growthSales: s.growth_sales || '+0%',
          growthOrders: s.growth_orders || '+0%',
          growthConversion: s.growth_conversion || '+0%',
          pendingOrdersCount: parseInt(s.pending_orders) || 0,
          todayOrders: parseInt(s.today_orders) || 0,
          todayItems: parseInt(s.today_items) || 0,
          todaySalesReversals: '₹ 0',
          todayFulfilled: parseInt(s.today_fulfilled) || 0,
          todayDelivered: parseInt(s.today_delivered) || 0,
          currencySymbol: s.currency_symbol || '₹',
          avatarBg: s.avatar_bg || 'bg-[#e5a000]',
          avatarText: s.avatar_text || String(s.id).padStart(2, '0'),
          color: s.color || '#e5a000',
          startOrderNum: parseInt(s.total_orders) || 0,
          channelName: s.channel_name || 'Online Store',
          customerPool: customerPool,
          dbOrders: storeOrders,
          dateRangeOverrides: storeDateRanges,
          abandonedCheckouts: storeCheckouts.map(c => ({
            id: c.checkout_id,
            created: c.created_label,
            customer: c.customer,
            region: c.region,
            status: c.status,
            total: c.total
          }))
        };
      });

      /* Replace STORES_DATA contents */
      Object.keys(STORES_DATA).forEach(k => delete STORES_DATA[k]);
      Object.assign(STORES_DATA, newData);

      console.log('[Turso] Loaded ' + stores.length + ' shopify stores, ' + orders.length + ' orders, ' + checkouts.length + ' checkouts');
    } catch (e) {
      console.warn('[Turso] Shopify load failed, using fallback data:', e);
    }
  }

  /* Fire async load */
  window._shopifyDBReady = loadShopifyFromTurso();
})();
