// Webpack Module ID: onOpen | Imports: none
e => {
  let {
    setOpen: t,
    handleOpen: n
  } = e;
  return e => {
    n ? n(!0, e) : t(!0);
  };
};