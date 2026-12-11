// Webpack Module ID: createOrder | Imports: none
() => e.mutate({
  mutation: tV
}).then(e => {
  let {
    data: {
      ecommercePaypalOrderRequest: {
        orderId: t
      }
    }
  } = e;
  return t;
}).catch(e => {
  throw t5(e), nd() && nh(e), e;
});