/**
 * Aangan & Co. — Client-side persistence layer (localStorage).
 * Manages favourite properties, local user accounts/sessions, and inquiry logs
 * without any external backend. Safe against restricted storage environments.
 */
(function (global) {
  'use strict';

  var EstReal = (global.EstReal = global.EstReal || {});

  var KEYS = {
    FAVORITES: 'Aangan_favorites_v1',
    USERS: 'Aangan_users_v1',
    SESSION: 'Aangan_session_v1',
    INQUIRIES: 'Aangan_inquiries_v1',
    NEWSLETTER: 'Aangan_newsletter_v1',
    CUSTOM_PROPERTIES: 'Aangan_custom_properties_v1'
  };

  var DEMO_USER = {
    id: 'usr-ananya',
    name: 'Ananya Mehta',
    email: 'ananya.mehta@aanganclient.in',
    password: 'AanganDemo2026',
    city: 'Mumbai',
    joinedAt: '2026-09-14'
  };

  var memoryFallback = {};

  function readStore(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return Object.prototype.hasOwnProperty.call(memoryFallback, key)
        ? memoryFallback[key]
        : fallback;
    }
  }

  function writeStore(key, value) {
    memoryFallback[key] = value;
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Fallback already captured in memoryFallback
    }
  }

  function emit(eventName, detail) {
    try {
      global.dispatchEvent(new CustomEvent(eventName, { detail: detail }));
    } catch (err) {
      // Ignore in non-DOM environments
    }
  }

  function ensureSeedUsers() {
    var users = readStore(KEYS.USERS, null);
    if (!Array.isArray(users) || users.length === 0) {
      writeStore(KEYS.USERS, [DEMO_USER]);
      return [DEMO_USER];
    }
    return users;
  }

  // Ensure demo client exists
  ensureSeedUsers();

  var storage = {
    DEMO_CREDENTIALS: {
      email: DEMO_USER.email,
      password: DEMO_USER.password
    },

    getFavorites: function () {
      var list = readStore(KEYS.FAVORITES, []);
      if (!Array.isArray(list)) return [];
      return list.filter(function (id) {
        return typeof id === 'string' && id !== 'preview-listing';
      });
    },

    isFavorite: function (propertyId) {
      return this.getFavorites().indexOf(propertyId) !== -1;
    },

    toggleFavorite: function (propertyId) {
      var favs = this.getFavorites().slice();
      var idx = favs.indexOf(propertyId);
      var saved;
      if (idx === -1) {
        favs.unshift(propertyId);
        saved = true;
      } else {
        favs.splice(idx, 1);
        saved = false;
      }
      writeStore(KEYS.FAVORITES, favs);
      emit('estreal:favorites-changed', { propertyId: propertyId, saved: saved, count: favs.length });
      return saved;
    },

    getCurrentUser: function () {
      var user = readStore(KEYS.SESSION, null);
      if (!user || typeof user !== 'object' || typeof user.name !== 'string' || typeof user.email !== 'string') {
        return null;
      }
      return user;
    },

    login: function (email, password) {
      var cleanEmail = String(email || '').trim().toLowerCase();
      var users = ensureSeedUsers();
      var match = null;
      for (var i = 0; i < users.length; i++) {
        if (users[i].email.toLowerCase() === cleanEmail && users[i].password === password) {
          match = users[i];
          break;
        }
      }
      if (!match) {
        return { ok: false, error: 'Incorrect email address or password. Please verify and try again.' };
      }
      var session = {
        id: match.id,
        name: match.name,
        email: match.email,
        city: match.city || 'Mumbai',
        joinedAt: match.joinedAt
      };
      writeStore(KEYS.SESSION, session);
      emit('estreal:auth-changed', { user: session });
      return { ok: true, user: session };
    },

    register: function (payload) {
      var name = String(payload.name || '').trim();
      var email = String(payload.email || '').trim().toLowerCase();
      var password = String(payload.password || '');
      var city = String(payload.city || 'Mumbai').trim();

      if (name.length < 2) {
        return { ok: false, error: 'Please enter your full name.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (password.length < 8) {
        return { ok: false, error: 'Password must be at least 8 characters.' };
      }

      var users = ensureSeedUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].email.toLowerCase() === email) {
          return { ok: false, error: 'An account with this email already exists. Please sign in instead.' };
        }
      }

      var newUser = {
        id: 'usr-' + Date.now(),
        name: name,
        email: email,
        password: password,
        city: city || 'Mumbai',
        joinedAt: new Date().toISOString().slice(0, 10)
      };

      users.push(newUser);
      writeStore(KEYS.USERS, users);

      var session = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        city: newUser.city,
        joinedAt: newUser.joinedAt
      };
      writeStore(KEYS.SESSION, session);
      emit('estreal:auth-changed', { user: session });
      return { ok: true, user: session };
    },

    logout: function () {
      writeStore(KEYS.SESSION, null);
      emit('estreal:auth-changed', { user: null });
    },

    saveInquiry: function (entry) {
      var list = readStore(KEYS.INQUIRIES, []);
      if (!Array.isArray(list)) list = [];
      var ref = 'AR-' + Math.floor(100000 + Math.random() * 900000);
      var record = {
        ref: ref,
        type: entry.type || 'Private Viewing',
        propertyId: entry.propertyId || null,
        propertyTitle: entry.propertyTitle || null,
        name: entry.name,
        email: entry.email,
        phone: entry.phone || '',
        preferredDate: entry.preferredDate || '',
        office: entry.office || '',
        message: entry.message || '',
        createdAt: new Date().toISOString()
      };
      list.unshift(record);
      writeStore(KEYS.INQUIRIES, list.slice(0, 25));
      return record;
    },

    getInquiries: function () {
      var list = readStore(KEYS.INQUIRIES, []);
      return Array.isArray(list) ? list : [];
    },

    subscribeNewsletter: function (email) {
      var list = readStore(KEYS.NEWSLETTER, []);
      if (!Array.isArray(list)) list = [];
      var clean = String(email || '').trim().toLowerCase();
      if (list.indexOf(clean) === -1) {
        list.push(clean);
        writeStore(KEYS.NEWSLETTER, list);
      }
      return true;
    },

    getCustomProperties: function () {
      var list = readStore(KEYS.CUSTOM_PROPERTIES, []);
      return Array.isArray(list) ? list : [];
    },

    addCustomProperty: function (property) {
      var list = this.getCustomProperties().slice();
      list.unshift(property);
      writeStore(KEYS.CUSTOM_PROPERTIES, list);
      emit('estreal:properties-changed', { property: property });
      return property;
    }
  };

  EstReal.storage = storage;
})(window);
