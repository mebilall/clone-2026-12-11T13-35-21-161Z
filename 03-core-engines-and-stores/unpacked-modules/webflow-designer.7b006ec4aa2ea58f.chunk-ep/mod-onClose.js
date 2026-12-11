// Webpack Module ID: onClose | Imports: none
e => {
  let {
    setOpen: t,
    handleOpen: n
  } = e;
  return e => {
    n ? n(!1, e) : t(!1);
  };
};