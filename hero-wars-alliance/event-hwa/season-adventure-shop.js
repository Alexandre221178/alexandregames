(() => {
  const offers = [...document.querySelectorAll('.valdur-offer')];
  const filters = [...document.querySelectorAll('.valdur-filters button')];
  const filterStatus = document.getElementById('valdur-filter-status');
  const totalOutput = document.getElementById('valdur-plan-total');
  const reset = document.getElementById('valdur-plan-reset');
  const format = new Intl.NumberFormat('en-US');
  const currencyLabels = {
    valor: ['Valor Coin', 'Valor Coins'],
    adventure: ['Adventure Coin', 'Adventure Coins'],
    emerald: ['Emerald', 'Emeralds']
  };

  const plannedOffers = offers.flatMap((offer) => {
    const quantity = offer.querySelector('.valdur-quantity');
    if (!quantity) return [];

    quantity.hidden = false;
    return [{
      input: quantity.querySelector('input'),
      reward: quantity.querySelector('.valdur-quantity-reward'),
      currency: offer.dataset.currency,
      price: Number(offer.dataset.price || 0),
      units: Number(offer.dataset.units || 0),
      unit: offer.dataset.unit
    }];
  });

  function readQuantity(input) {
    const quantity = Math.floor(input.valueAsNumber);
    if (!Number.isSafeInteger(quantity) || quantity < 1) return 0;
    return input.max === '' ? quantity : Math.min(Number(input.max), quantity);
  }

  function updatePlan() {
    const totals = { valor: 0, adventure: 0, emerald: 0 };
    let purchases = 0;
    let unpricedPurchases = 0;

    for (const { input, reward, currency, price, units, unit } of plannedOffers) {
      const count = readQuantity(input);
      purchases += count;
      totals[currency] += count * price;
      if (price === 0) unpricedPurchases += count;
      reward.textContent = count && units ? `${format.format(count * units)} ${unit} planned` : '';
    }

    const costs = Object.entries(totals)
      .filter(([, cost]) => cost > 0)
      .map(([currency, cost]) => `${format.format(cost)} ${currencyLabels[currency][Number(cost !== 1)]}`);

    const countLabel = purchases === 1 ? 'purchase' : 'purchases';
    const summary = [`${format.format(purchases)} ${countLabel} planned`];
    if (costs.length) summary.push(costs.join(' · '));
    if (unpricedPurchases) {
      const label = unpricedPurchases === 1 ? 'purchase' : 'purchases';
      summary.push(`Check the in-game price for ${format.format(unpricedPurchases)} ${label}`);
    }

    totalOutput.value = `${summary.join('. ')}.`;
    reset.disabled = purchases === 0;
  }

  for (const { input } of plannedOffers) {
    input.addEventListener('input', updatePlan);
    input.addEventListener('change', () => {
      input.value = readQuantity(input);
      updatePlan();
    });
  }

  reset.addEventListener('click', () => {
    for (const { input } of plannedOffers) input.value = 0;
    updatePlan();
    document.querySelector('.valdur-filters button[aria-pressed="true"]').focus();
  });

  for (const filter of filters) {
    filter.addEventListener('click', () => {
      for (const button of filters) {
        button.setAttribute('aria-pressed', String(button === filter));
      }

      let visibleOffers = 0;
      for (const offer of offers) {
        offer.hidden = filter.dataset.filter !== 'all' && filter.dataset.filter !== offer.dataset.currency;
        if (!offer.hidden) visibleOffers += 1;
      }
      filterStatus.textContent = `${visibleOffers} offers shown.`;
    });
  }

  document.querySelector('.valdur-tools').hidden = false;
  updatePlan();
})();
