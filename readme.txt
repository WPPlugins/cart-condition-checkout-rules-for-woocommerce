=== Cart Condition Checkout Rules for WooCommerce ===
Contributors: codconfirmchat
Tags: woocommerce, checkout, shipping, payment gateways, fees
Requires at least: 6.4
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Hide shipping methods and payment gateways or add fees based on the cart. Works with Checkout blocks, classic checkout and HPOS.

== Description ==

Cart Condition Checkout Rules for WooCommerce lets you control checkout without code. Create rules under WooCommerce > Checkout Rules. Each rule has one action and any number of conditions.

**Actions**

* Hide shipping methods (for example hide Free shipping on small orders)
* Hide payment gateways (for example no Cash on delivery for heavy carts or outside your home country)
* Add a fee (fixed amount or percent of the cart subtotal, optionally taxable)

**Conditions**

* Products in the cart (simple products and variations)
* Product categories in the cart (parent categories match too)
* Cart subtotal
* Cart weight
* Shipping country
* Shipping zone
* Customer role (including guests)
* Applied coupon
* Chosen shipping method (for payment and fee rules)

Match all conditions or any condition. Disable a rule without deleting it.

**Built for modern WooCommerce**

* Works with the Cart and Checkout blocks and with the classic shortcode checkout. Rules run on the server, so the Store API enforces them when an order is placed.
* Compatible with High-Performance Order Storage (HPOS).
* No data is sent anywhere. No tracking, no external requests.

== Installation ==

1. Install and activate WooCommerce.
2. Upload the plugin and activate it.
3. Go to WooCommerce > Checkout Rules and add a rule.

== Frequently Asked Questions ==

= A rule hides every shipping method. What happens? =
WooCommerce shows its "no shipping options" message. Check your rule conditions and make sure at least one method stays available.

= Does it work with the Checkout block? =
Yes. Shipping, payment and fee changes update in the block when the cart, address, coupon or shipping choice changes.

= Can a payment rule depend on the payment method the customer picks? =
No. Fees based on the chosen payment method are not supported in this version.

== Changelog ==

= 1.0.0 =
* First release.
