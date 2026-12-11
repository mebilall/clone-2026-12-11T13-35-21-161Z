(function () {
  var isLoggedIn = "true" === "true";

  ////////////////////////////////////////////////////////////////////////////////
  // code shared between both logged in and logged out states

  function getFirstTouchCookie(firstTouchCookieKey) {
    if (!firstTouchCookieKey) return;
    return document.cookie.split(';').find(function (item) {
      return item.trim().indexOf(firstTouchCookieKey + '=') === 0;
    });
  }
  function setFirstTouchCookie(firstTouchCookieKey, firstTouchParams) {
    var expireDate = new Date();
    var domain;
    try {
      domain = new URL("https://webflow.com").hostname;
    } catch (err) {
      console.log(err);
      domain = window.location.hostname.toString();
    }
    expireDate.setTime(expireDate.getTime() + 365 * 24 * 60 * 60 * 1000);
    document.cookie = [firstTouchCookieKey, '=', encodeURIComponent(JSON.stringify(firstTouchParams)), ';secure', ';domain=.', domain, ';path=/', ';expires=', expireDate.toUTCString()].join('');
  }
  function parseFirstTouchParams(firstTouchCookieKey, firstTouchCookie) {
    try {
      return JSON.parse(decodeURIComponent(firstTouchCookie).trim().substring(firstTouchCookieKey.length + 1, firstTouchCookie.length));
    } catch (e) {
      console.log(e);
    }
  }

  // We apply a limit on a presignup breadcrumbs entry in order to not allow cookie to grow too big
  // (above 4000 bytes, which was a max size of cookies allowed by our infrastructure
  // when the issue was reported).
  //
  // A sophisticated approach could be to check length of a whole cookie and, if too big in bytes,
  // decide what data to remove from the cookie. But we decided to take a simplified one:
  // we know that "presignup_breadcrumbs" is so far the only first touch cookie's field which
  // grows a lot over time (adding a URL to an array potentially on every page visit), therefore 
  // we can focus on that field only. Next, we do not count real bytes in a serialized cookie,
  // but string chars (they could differ for example for emojis, but we do not expect emojis in URLs).
  // Moreover, we ignore bytes added between array entries in a serialized JSON (double quotes, commas,
  // spaces). Instead, we limit URLs to arbitrarily chosen:
  // - max 10 URLs
  // - max 1000 characters (sum of those URLs)
  //
  function limitPresignupBreadcrumbs(breadcrumbs) {
    var urlsLimit = 10;
    var charsLimit = 1000;
    var limitedBreadcrumbs = [];
    var charsTotal = 0;
    for (let i = breadcrumbs.length - 1; i >= 0; i--) {
      if (limitedBreadcrumbs.length < urlsLimit) {
        charsTotal += breadcrumbs[i].length;
        if (charsTotal <= charsLimit) {
          limitedBreadcrumbs.push(breadcrumbs[i]);
        }
      }
    }
    limitedBreadcrumbs.reverse();
    return limitedBreadcrumbs;
  }

  ////////////////////////////////////////////////////////////////////////////////
  // code for a logged in user

  if (isLoggedIn) {
    var a_uid = "69413e5035fdf9cdb9543360";
    var a_pl = "free";
    var a_cr = "Tue Dec 16 2025 11:11:12 GMT+0000 (Coordinated Universal Time)";
    var a_school = "";

    // This is useful to quickly access user variables via window object
    var _dashboard_vars = {
      subscriptionPlan: a_pl,
      created: a_cr
    };
    window.wm_userRole = _dashboard_vars;

    // Here we define user properties that are easier to define on the
    // client side
    var _user_meta = {
      'last open dashboard': new Date()
    };
    if (typeof dashboard != 'undefined' && dashboard.queryObj().school) {
      // school discount
      _user_meta['School Discount'] = a_school ? true : false;
    }

    // Only call identify on dashboard paths
    var pathname = window.location.pathname;
    if (/^\/dashboard(\/.*)?$/.test(pathname) || /^\/websites(\/.*)?$/.test(pathname) || /^\/designers(\/.*)?$/.test(pathname) || /^\/website(\/.*)?$/.test(pathname) || /^\/team(\/.*)?$/.test(pathname)) {
      analytics.identify(a_uid, _user_meta);
    }
    (function limitSizeOfPreviouslyCreatedFirstTouchCookie() {
      var firstTouchCookieKey = window.SharedConfig && window.SharedConfig.FIRST_TOUCH_COOKIE;
      if (!firstTouchCookieKey) return;
      var firstTouchCookie = getFirstTouchCookie(firstTouchCookieKey);
      if (!firstTouchCookie) return;
      var firstTouchParams = parseFirstTouchParams(firstTouchCookieKey, firstTouchCookie);
      if (!firstTouchParams) return;
      if (firstTouchParams.presignup_breadcrumbs) {
        firstTouchParams.presignup_breadcrumbs = limitPresignupBreadcrumbs(firstTouchParams.presignup_breadcrumbs);
        setFirstTouchCookie(firstTouchCookieKey, firstTouchParams);
      }
    })();
    return;
  }

  ////////////////////////////////////////////////////////////////////////////////
  // code for a logged out / anonymous user

  if (!isLoggedIn) {
    function getQueryParam(param) {
      var query = window.location.search.substring(1);
      var params = query.split('&');
      for (var i = 0; i < params.length; i++) {
        var pair = params[i].split('=');
        if (decodeURIComponent(pair[0]) === param) {
          return decodeURIComponent(pair[1]);
        }
      }
      return null;
    }
    function getURLDomainName(url) {
      var a = document.createElement('a');
      a.href = url;
      return a.hostname;
    }
    function getBreadcrumb() {
      var match = 'utm_';
      var hasUtm = window.location.search.substr(1).split('&').some(function (query) {
        var chunks = query.split('=');
        var key = chunks[0];
        return key.startsWith(match);
      });
      return hasUtm ? window.location.host + window.location.pathname + window.location.search + window.location.hash : '';
    }
    function handleFirstTouchParams(firstTouchCookieKey, gatherFirstTouchParamsFn, updateBreadcrumbInFirstTouchParamsFn) {
      if (!firstTouchCookieKey) return;
      var firstTouchCookie = getFirstTouchCookie(firstTouchCookieKey);
      var breadcrumb = getBreadcrumb();
      if (!firstTouchCookie) {
        var firstTouchParams = gatherFirstTouchParamsFn(breadcrumb);
        setFirstTouchCookie(firstTouchCookieKey, firstTouchParams);
      } else if (breadcrumb) {
        var firstTouchParams = parseFirstTouchParams(firstTouchCookieKey, firstTouchCookie);
        if (!firstTouchParams) return;
        updateBreadcrumbInFirstTouchParamsFn(firstTouchParams, breadcrumb);
        setFirstTouchCookie(firstTouchCookieKey, firstTouchParams);
      }
    }
    if (window.self !== window.top) {
      // If this is loaded in an iframe, skip setting the first touch cookie.
      // We load the dashboard sign up page in an iframe (within a modal) on marketing pages
      // and the iframe has the incorrect first touch parameters. 
      // Therefore, we'll let the marketing page itself set the cookie and skip setting it here.
      return;
    }
    handleFirstTouchParams(window.SharedConfig && window.SharedConfig.FIRST_TOUCH_COOKIE, function gatherFirstTouchParams(breadcrumb) {
      var firstTouchParams = {
        first_touch_date: new Date().toISOString(),
        initial_utm_campaign: getQueryParam('utm_campaign'),
        initial_utm_content: getQueryParam('utm_content'),
        initial_utm_medium: getQueryParam('utm_medium'),
        initial_utm_source: getQueryParam('utm_source'),
        initial_utm_term: getQueryParam('utm_term'),
        initial_gclid: getQueryParam('gclid'),
        initial_page_url: document.location.href
      };
      if (document.referrer) {
        firstTouchParams['initial_referrer'] = document.referrer;
        firstTouchParams['initial_referring_domain'] = getURLDomainName(document.referrer);
      }
      if (breadcrumb) {
        firstTouchParams.presignup_breadcrumbs = limitPresignupBreadcrumbs([breadcrumb]);
      }
      return firstTouchParams;
    }, function updateBreadcrumbInFirstTouchParams(firstTouchParams, breadcrumb) {
      if (!firstTouchParams.presignup_breadcrumbs) {
        firstTouchParams.presignup_breadcrumbs = [];
      }
      firstTouchParams.presignup_breadcrumbs.push(breadcrumb);
      firstTouchParams.presignup_breadcrumbs = limitPresignupBreadcrumbs(firstTouchParams.presignup_breadcrumbs);
    });
  }

  ////////////////////////////////////////////////////////////////////////////////
})();