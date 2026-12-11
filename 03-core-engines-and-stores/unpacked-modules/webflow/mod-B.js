// Webpack Module ID: B | Imports: none
(e, t) => {
  for (var i in s) if (!(i in t || s[i].optional)) throw TypeError(`Missing field: "${i}"`);
  var o = n();
  for (i in s) s[i].write(o, t[i]);
  return null !== e && e.push(r, o), o;
};