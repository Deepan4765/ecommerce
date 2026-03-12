import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../store';
import { closeCartDrawer, removeItem, updateQuantity } from '../store/slices/cartSlice';
import { XMarkIcon, MinusIcon, PlusIcon, TrashIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';

/**
 * Cart drawer component
 */
export function CartDrawer() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isCartDrawerOpen);
  const items = useAppSelector((state) => state.cart.items);
  const coupon = useAppSelector((state) => state.cart.coupon);

  const subtotal = items.reduce(
    (sum, item) => sum + (item.salePrice || item.price) * item.quantity,
    0
  );

  const discount = coupon
    ? coupon.type === 'percent'
      ? subtotal * (coupon.value / 100)
      : coupon.value
    : 0;

  const shipping = subtotal > 500 ? 0 : 50;
  const tax = (subtotal - discount) * 0.18;
  const total = subtotal - discount + shipping + tax;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={() => dispatch(closeCartDrawer())}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-xl dark:bg-slate-900">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {t('cart.title')}
            </h2>
            <button
              onClick={() => dispatch(closeCartDrawer())}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ShoppingBagIcon className="mb-4 h-16 w-16 text-slate-300 dark:text-slate-600" />
                <h3 className="mb-2 text-lg font-medium text-slate-900 dark:text-white">
                  {t('cart.empty')}
                </h3>
                <p className="mb-6 text-sm text-slate-500">{t('cart.emptyDescription')}</p>
                <button
                  onClick={() => dispatch(closeCartDrawer())}
                  className="rounded-lg bg-teal-600 px-6 py-2 text-sm font-medium text-white hover:bg-teal-700"
                >
                  {t('cart.continueShopping')}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex gap-4 rounded-lg border border-slate-200 p-3 dark:border-slate-700"
                  >
                    {/* Image */}
                    <Link
                      to={`/product/${item.product?.slug || item.productId}`}
                      onClick={() => dispatch(closeCartDrawer())}
                      className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100"
                    >
                      <img
                        src={item.image?.url || 'https://via.placeholder.com/80'}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex flex-1 flex-col">
                      <Link
                        to={`/product/${item.product?.slug || item.productId}`}
                        onClick={() => dispatch(closeCartDrawer())}
                        className="text-sm font-medium text-slate-900 hover:text-teal-600 dark:text-white dark:hover:text-teal-400"
                      >
                        {item.title}
                      </Link>
                      {item.variant && (
                        <p className="text-xs text-slate-500">
                          {Object.entries(item.variant.attributes)
                            .map(([key, value]) => `${key}: ${value}`)
                            .join(', ')}
                        </p>
                      )}
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  productId: item.productId,
                                  variantId: item.variantId,
                                  quantity: item.quantity - 1,
                                })
                              )
                            }
                            className="rounded border border-slate-300 p-1 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
                          >
                            <MinusIcon className="h-3 w-3" />
                          </button>
                          <span className="text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  productId: item.productId,
                                  variantId: item.variantId,
                                  quantity: item.quantity + 1,
                                })
                              )
                            }
                            disabled={item.quantity >= item.maxQuantity}
                            className="rounded border border-slate-300 p-1 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-600 dark:hover:bg-slate-800"
                          >
                            <PlusIcon className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="text-right">
                          {item.salePrice ? (
                            <>
                              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                ₹{(item.salePrice * item.quantity).toFixed(2)}
                              </p>
                              <p className="text-xs text-slate-500 line-through">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </p>
                            </>
                          ) : (
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              ₹{(item.price * item.quantity).toFixed(2)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() =>
                        dispatch(
                          removeItem({
                            productId: item.productId,
                            variantId: item.variantId,
                          })
                        )
                      }
                      className="self-start rounded p-1 text-slate-400 hover:text-red-500"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">{t('cart.subtotal')}</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{t('cart.discount')}</span>
                    <span className="font-medium text-green-600">-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">{t('cart.shipping')}</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {shipping === 0 ? t('common.free') : `₹${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">{t('cart.tax')}</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    ₹{tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 dark:border-slate-600">
                  <span className="font-semibold text-slate-900 dark:text-white">{t('cart.total')}</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    ₹{total.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                onClick={() => dispatch(closeCartDrawer())}
                className="mt-4 block w-full rounded-lg bg-teal-600 py-3 text-center font-medium text-white hover:bg-teal-700"
              >
                {t('cart.proceedToCheckout')}
              </Link>

              <button
                onClick={() => dispatch(closeCartDrawer())}
                className="mt-2 w-full py-2 text-center text-sm text-slate-600 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
              >
                {t('cart.continueShopping')}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

