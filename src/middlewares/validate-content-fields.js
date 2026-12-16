const { validateFooterPhone } = require('../api/global/validate-footer-phone');

module.exports = () => {
  return async (ctx, next) => {
    const { method, url, body } = ctx.request;
    const isWrite = method === 'PUT' || method === 'POST';
    const isAdminContent =
      url.includes('/content-manager/') && url.includes('api::');

    if (isWrite && isAdminContent) {
      const data = body?.data ?? body;

      if (url.includes('api::global.global')) {
        validateFooterPhone(data);
      }
    }

    await next();
  };
};
