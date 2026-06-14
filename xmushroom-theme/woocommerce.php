<?php
/**
 * WooCommerce Custom Wrapper Template
 *
 * This template handles the standard output wrapping for all WooCommerce pages,
 * ensuring they render cleanly inside our brand-green off-white theme grid layouts.
 *
 * @package XMushroom
 * @since 1.0.0
 */

get_header(); ?>

<div class="w-full bg-brandBgLight py-12">
    <div class="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        
        <!-- Condition layout if dynamic sidebar should be present -->
        <main class="lg:col-span-9 space-y-6">
            <div class="woocommerce-custom-content bg-white border border-brandBorder p-6 md:p-8 rounded-2xl shadow-sm prose max-w-none text-xs text-gray-650 leading-relaxed">
                <?php 
                // Core WooCommerce single/archive/cart injection hook
                woocommerce_content(); 
                ?>
            </div>
        </main>

        <!-- Sidebar Column - registered dynamically in functions.php -->
        <aside class="lg:col-span-3 space-y-6">
            <?php 
            if ( is_active_sidebar( 'shop-sidebar' ) ) {
                dynamic_sidebar( 'shop-sidebar' );
            } else {
                // Fallback default widgets to present cohesive functional options
                ?>
                <section class="widget p-5 bg-white border border-brandBorder rounded-2xl space-y-4">
                    <h4 class="widget-title text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">
                        <?php esc_html_e( 'Botanical Guarantee', 'xmushroom' ); ?>
                    </h4>
                    <p class="text-[10px] text-gray-500 leading-relaxed font-sans m-0">
                        <?php esc_html_e( 'Every blend purchase is backed by our strict triple adaptogen promises: scientific potency, clean certification, and digestive comfort guarantee.', 'xmushroom' ); ?>
                    </p>
                </section>

                <section class="widget p-5 bg-white border border-brandBorder rounded-2xl space-y-4">
                    <h4 class="widget-title text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">
                        <?php esc_html_e( 'Need Advice?', 'xmushroom' ); ?>
                    </h4>
                    <p class="text-[10px] text-gray-500 leading-relaxed font-sans m-0">
                        <?php esc_html_e( 'Activate Aura, our certified virtual apothecary sommelier, using the floating assistant widget at the bottom right corner of your screen.', 'xmushroom' ); ?>
                    </p>
                </section>
                <?php
            }
            ?>
        </aside>

    </div>
</div>

<?php get_footer(); ?>
