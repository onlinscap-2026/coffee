<?php
/**
 * The template for displaying the custom front page.
 *
 * @package XMushroom
 * @since 1.0.0
 */

get_header(); ?>

<!-- HERO BANNER SECTION -->
<section class="relative min-h-[90vh] flex items-center bg-brandBgLight pt-24 pb-16 overflow-hidden border-b border-brandBorder">
    <!-- Decorative organic background blurs -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brandBorder/40 blur-3xl -mr-32 -mt-32 -z-10 animate-pulse"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brandGreen/5 blur-3xl -ml-24 -mb-24 -z-10"></div>

    <div class="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Content text -->
        <div class="lg:col-span-7 space-y-6 text-left">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-brandGreen/10 border border-brandGreen/15 rounded-full text-brandGreen text-xs font-semibold uppercase tracking-widest font-mono">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 text-brandGold"></i>
                <?php esc_html_e( 'Releasing Acidity, Reintroducing Power', 'xmushroom' ); ?>
            </div>

            <h1 class="text-4xl md:text-5xl xl:text-6xl font-serif font-semibold text-brandBrown tracking-tight leading-[1.05] m-0">
                <?php esc_html_e( 'The Smarter Coffee for', 'xmushroom' ); ?> <br>
                <span class="text-brandGreen underline decoration-brandGold decoration-3 underline-offset-6"><?php esc_html_e( 'Energy, Focus & Wellness', 'xmushroom' ); ?></span>
            </h1>

            <p class="text-sm md:text-base text-gray-600 max-w-2xl leading-relaxed font-sans m-0">
                <?php esc_html_e( 'Enjoy sustained, crash-free energy, sharper mental focus, immune support, and soothing digestive balance with every delicious roasted cup of XMushroom. Blended with 4 powerful adaptogenic mushrooms.', 'xmushroom' ); ?>
            </p>

            <!-- Action CTAs -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="no-underline px-8 py-4 bg-brandGreen hover:bg-brandGreenDark text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer">
                    <?php esc_html_e( 'Shop Our Blend', 'xmushroom' ); ?> <i data-lucide="chevron-right" class="w-4 h-4"></i>
                </a>
                <a href="#xapothecary-quiz-root" class="no-underline px-8 py-4 bg-[#F2EDE4] hover:bg-[#E4DDD2] text-[#2D241E] border border-brandGold rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5">
                    <?php esc_html_e( 'Take Wellness Quiz', 'xmushroom' ); ?>
                </a>
            </div>

            <!-- Trust badges row -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-brandBorder pt-6 mt-6 shrink-0">
                <div class="flex gap-2 items-start">
                    <div class="p-1 rounded-md bg-brandGreen/5 text-brandGreen">
                        <i data-lucide="shield-check" class="w-4 h-4 shrink-0"></i>
                    </div>
                    <div>
                        <h5 class="text-[11px] font-bold text-gray-900 leading-tight m-0"><?php esc_html_e( 'Organic Ingredients', 'xmushroom' ); ?></h5>
                        <p class="text-[9px] text-gray-500 font-sans mt-0.5 m-0"><?php esc_html_e( 'Pristine, 100% certified', 'xmushroom' ); ?></p>
                    </div>
                </div>
                <div class="flex gap-2 items-start">
                    <div class="p-1 rounded-md bg-brandGreen/5 text-brandGreen">
                        <i data-lucide="zap" class="w-4 h-4 shrink-0"></i>
                    </div>
                    <div>
                        <h5 class="text-[11px] font-bold text-gray-900 leading-tight m-0"><?php esc_html_e( 'Zero Crash or Jitters', 'xmushroom' ); ?></h5>
                        <p class="text-[9px] text-gray-500 font-sans mt-0.5 m-0"><?php esc_html_e( 'Clean cortisol curves', 'xmushroom' ); ?></p>
                    </div>
                </div>
                <div class="flex gap-2 items-start">
                    <div class="p-1 rounded-md bg-brandGreen/5 text-brandGreen">
                        <i data-lucide="smile" class="w-4 h-4 shrink-0"></i>
                    </div>
                    <div>
                        <h5 class="text-[11px] font-bold text-gray-900 leading-tight m-0"><?php esc_html_e( 'Purified Digestive Alkalinity', 'xmushroom' ); ?></h5>
                        <p class="text-[9px] text-gray-500 font-sans mt-0.5 m-0"><?php esc_html_e( 'Nourishing & alkaline', 'xmushroom' ); ?></p>
                    </div>
                </div>
                <div class="flex gap-2 items-start">
                    <div class="p-1 rounded-md bg-brandGreen/5 text-brandGreen">
                        <i data-lucide="brain" class="w-4 h-4 shrink-0"></i>
                    </div>
                    <div>
                        <h5 class="text-[11px] font-bold text-gray-900 leading-tight m-0"><?php esc_html_e( 'USDA Adaptogenic Mushrooms', 'xmushroom' ); ?></h5>
                        <p class="text-[9px] text-gray-500 font-sans mt-0.5 m-0"><?php esc_html_e( '1500mg therapeutic dose', 'xmushroom' ); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Product Hero Image column -->
        <div class="lg:col-span-5 relative flex justify-center">
            <div class="relative w-full max-w-[380px] aspect-square rounded-2xl overflow-hidden border border-brandBorder bg-white p-6 shadow-md flex items-center justify-center">
                <img src="<?php echo esc_url( get_template_directory_uri() . '/images/xm_coffee_product.jpg' ); ?>" alt="XMushroom Coffee Bag" class="max-h-full max-w-full object-contain" onerror="this.src='https://picsum.photos/seed/coffee/600/600'">
                <!-- Float badge -->
                <div class="absolute top-4 right-4 bg-brandGreen text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full font-mono shadow-md">
                    <?php esc_html_e( 'Original Blend • Organic', 'xmushroom' ); ?>
                </div>
                <div class="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs border border-brandBorder px-3 py-2 rounded-xl shadow-md text-[10px] font-medium flex items-center gap-1.5 text-gray-600">
                    <span class="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping shrink-0"></span>
                    <span><?php esc_html_e( 'Ships globally within 24 Hrs', 'xmushroom' ); ?></span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- BENEFITS / SPECIFICATIONS SECTION -->
<section id="benefits-section" class="py-20 bg-brandBgAlt border-b border-brandBorder text-center">
    <div class="w-full max-w-7xl mx-auto px-6 space-y-12">
        <div class="space-y-3 max-w-xl mx-auto">
            <span class="text-[9px] bg-brandGreen/10 border border-brandGreen/20 text-brandGreen px-3 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
                <?php esc_html_e( 'Why Mushroom Coffee?', 'xmushroom' ); ?>
            </span>
            <h2 class="text-3xl md:text-4xl font-serif font-semibold text-brandBrown tracking-tight leading-tight m-0">
                <?php esc_html_e( 'Formulated to Support Complete Mind-Body Performance', 'xmushroom' ); ?>
            </h2>
            <p class="text-xs text-xs text-gray-500">
                <?php esc_html_e( 'Unlock high clean energy ceilings. Regular coffee dumps acid; we supply therapeutic balance.', 'xmushroom' ); ?>
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="p-6 bg-white border border-brandBorder rounded-2xl shadow-sm text-left space-y-4">
                <div class="w-10 h-10 rounded-xl bg-brandGreen/5 text-brandGreen flex items-center justify-center">
                    <i data-lucide="brain" class="w-5 h-5"></i>
                </div>
                <h4 class="text-base font-bold text-gray-900 m-0"><?php esc_html_e( 'Steady Cognitive Focus', 'xmushroom' ); ?></h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans m-0">
                    <?php esc_html_e( 'By supplementing regular robust Arabica beans with neuro-supportive Hericium erinaceus, we stimulate critical Nerve Growth factors for flawless decision making.', 'xmushroom' ); ?>
                </p>
            </div>
            <div class="p-6 bg-white border border-brandBorder rounded-2xl shadow-sm text-left space-y-4">
                <div class="w-10 h-10 rounded-xl bg-brandGreen/5 text-brandGreen flex items-center justify-center">
                    <i data-lucide="activity" class="w-5 h-5"></i>
                </div>
                <h4 class="text-base font-bold text-gray-900 m-0"><?php esc_html_e( 'Alkaline Gut Comfort', 'xmushroom' ); ?></h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans m-0">
                    <?php esc_html_e( 'Siberian Chaga contains extreme concentrations of superoxide dismutase (SOD) which completely neutralizes normal coffee acidity to soothe your stomach.', 'xmushroom' ); ?>
                </p>
            </div>
            <div class="p-6 bg-white border border-brandBorder rounded-2xl shadow-sm text-left space-y-4">
                <div class="w-10 h-10 rounded-xl bg-brandGreen/5 text-brandGreen flex items-center justify-center">
                    <i data-lucide="shield" class="w-5 h-5"></i>
                </div>
                <h4 class="text-base font-bold text-gray-900 m-0"><?php esc_html_e( 'Immune System Shield', 'xmushroom' ); ?></h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans m-0">
                    <?php esc_html_e( 'Reishi and Cordyceps contain potent beta-glucans and immunomodulatory polysaccharides that enrich systemic health and support natural adrenal healing.', 'xmushroom' ); ?>
                </p>
            </div>
        </div>
    </div>
</section>

<!-- THE INTERACTIVE WELLNESS QUIZ -->
<section class="py-20 bg-white border-b border-brandBorder text-center">
    <div class="w-full max-w-4xl mx-auto px-6 space-y-6">
        <div class="max-w-xl mx-auto space-y-3">
            <span class="text-[10px] bg-brandGold/10 border border-brandGold/15 text-brandGold px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
                <?php esc_html_e( 'Personal Adaptogens Matrix Selector', 'xmushroom' ); ?>
            </span>
            <h2 class="text-3xl font-serif font-semibold text-brandBrown m-0"><?php esc_html_e( 'Calibrate Your Daily Adaptogen Ratio', 'xmushroom' ); ?></h2>
            <p class="text-xs text-gray-500 m-0"><?php esc_html_e( 'Take the short profiler questionnaire below to unlock your custom wellness prescription recommendation instantly.', 'xmushroom' ); ?></p>
        </div>
        
        <!-- Shortcode Trigger widget -->
        <?php echo do_shortcode( '[xmushroom_quiz]' ); ?>
    </div>
</section>

<!-- DYNAMIC WOOCOMMERCE PRODUCT CATALOG SECTION -->
<section class="py-20 bg-brandBgLight border-b border-brandBorder text-center">
    <div class="w-full max-w-7xl mx-auto px-6 space-y-12">
        <div class="space-y-3 max-w-xl mx-auto">
            <span class="text-[9px] bg-brandGreen/10 border border-brandGreen/20 text-brandGreen px-3 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
                <?php esc_html_e( 'Functional Shop', 'xmushroom' ); ?>
            </span>
            <h2 class="text-3xl font-serif font-semibold text-brandBrown tracking-tight leading-tight m-0">
                <?php esc_html_e( 'Initiate Your Medicinal Ritual', 'xmushroom' ); ?>
            </h2>
            <p class="text-xs text-gray-500">
                <?php esc_html_e( 'Sourced organically. Third-party verified for absolute biological concentration.', 'xmushroom' ); ?>
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <?php
            // Dynamic WooCommerce Product Query inside Front Page standard template
            if ( class_exists( 'WooCommerce' ) ) {
                $args = array(
                    'post_type'      => 'product',
                    'posts_per_page' => 3,
                );
                $loop = new WP_Query( $args );
                if ( $loop->have_posts() ) {
                    while ( $loop->have_posts() ) {
                        $loop->the_post();
                        global $product;
                        ?>
                        <div class="bg-white border border-brandBorder p-5 rounded-2xl shadow-sm text-center flex flex-col justify-between group h-full">
                            <div>
                                <div class="bg-brandBgAlt rounded-xl p-4 overflow-hidden relative aspect-square flex items-center justify-center mb-4">
                                    <?php if ( $product->is_on_sale() ) : ?>
                                        <span class="absolute top-2 left-2 bg-[#D4AF37] text-white font-mono text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded shadow-sm z-10">Sale</span>
                                    <?php endif; ?>
                                    <?php 
                                    if ( has_post_thumbnail() ) {
                                        the_post_thumbnail( 'medium', array( 'class' => 'max-h-full max-w-full object-contain transition-transform group-hover:scale-103 duration-700' ) );
                                    } else {
                                        echo '<img src="https://picsum.photos/seed/bag/300/300" class="max-h-full max-w-full object-contain">';
                                    }
                                    ?>
                                </div>
                                <h4 class="text-sm font-bold text-brandBrown mt-0 mb-1 leading-snug"><?php the_title(); ?></h4>
                                <p class="text-[10px] text-gray-400 font-mono tracking-wide uppercase mb-2">30 Certified Servings</p>
                                <div class="text-[#2A4331] font-mono font-bold text-xs mb-4">
                                    <?php echo $product->get_price_html(); ?>
                                </div>
                            </div>
                            <div>
                                <a href="<?php the_permalink(); ?>" class="block w-full text-center py-2.5 bg-brandGreen hover:bg-brandGreenDark text-white text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all no-underline">
                                    <?php esc_html_e( 'View Recipe Details', 'xmushroom' ); ?>
                                </a>
                            </div>
                        </div>
                        <?php
                    }
                    wp_reset_postdata();
                } else {
                    xmushroom_render_fallback_products();
                }
            } else {
                xmushroom_render_fallback_products();
            }
            ?>
        </div>
    </div>
</section>

<!-- RENDER BEAUTIFUL GRAPHIC PLACEHOLDERS IF WOOCOMMERCE STORES ARE EMPTY -->
<?php
function xmushroom_render_fallback_products() {
    ?>
    <!-- Product 1 -->
    <div class="bg-white border border-brandBorder p-5 rounded-2xl shadow-sm text-center flex flex-col justify-between group h-full">
        <div>
            <div class="bg-brandBgAlt rounded-xl p-4 overflow-hidden relative aspect-square flex items-center justify-center mb-4">
                <img src="<?php echo esc_url( get_template_directory_uri() . '/images/xm_coffee_product.jpg' ); ?>" class="max-h-full max-w-full object-contain" onerror="this.src='https://picsum.photos/seed/coffee/500/500'">
            </div>
            <h4 class="text-sm font-bold text-brandBrown mt-0 mb-1 leading-snug">XMushroom Coffee: Original Blend</h4>
            <p class="text-[10px] text-gray-400 font-mono tracking-wide uppercase mb-2">30 Certified Servings</p>
            <div class="text-[#2A4331] font-mono font-bold text-xs mb-4">
                $39.00
            </div>
        </div>
        <div>
            <a href="#" class="block w-full text-center py-2.5 bg-brandGreen hover:bg-brandGreenDark text-white text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all no-underline">
                <?php esc_html_e( 'Buy Original', 'xmushroom' ); ?>
            </a>
        </div>
    </div>

    <!-- Product 2 -->
    <div class="bg-white border border-brandBorder p-5 rounded-2xl shadow-sm text-center flex flex-col justify-between group h-full">
        <div>
            <div class="bg-brandBgAlt rounded-xl p-4 overflow-hidden relative aspect-square flex items-center justify-center mb-4">
                <span class="absolute top-2 left-2 bg-[#D4AF37] text-white font-mono text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded shadow-sm z-10">Popular</span>
                <img src="https://picsum.photos/seed/reishi/400/400" class="max-h-full max-w-full object-contain">
            </div>
            <h4 class="text-sm font-bold text-brandBrown mt-0 mb-1 leading-snug">Calm Reishi Apothecary Refills</h4>
            <p class="text-[10px] text-gray-400 font-mono tracking-wide uppercase mb-2">Immune Protection Powder</p>
            <div class="text-[#2A4331] font-mono font-bold text-xs mb-4">
                $24.50
            </div>
        </div>
        <div>
            <a href="#" class="block w-full text-center py-2.5 bg-brandGreen hover:bg-brandGreenDark text-white text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all no-underline">
                <?php esc_html_e( 'Select Refills', 'xmushroom' ); ?>
            </a>
        </div>
    </div>

    <!-- Product 3 -->
    <div class="bg-white border border-brandBorder p-5 rounded-2xl shadow-sm text-center flex flex-col justify-between group h-full">
        <div>
            <div class="bg-brandBgAlt rounded-xl p-4 overflow-hidden relative aspect-square flex items-center justify-center mb-4">
                <img src="https://picsum.photos/seed/cup/400/400" class="max-h-full max-w-full object-contain">
            </div>
            <h4 class="text-sm font-bold text-brandBrown mt-0 mb-1 leading-snug">Bamboo Dual-Speed Electric Frother</h4>
            <p class="text-[10px] text-gray-400 font-mono tracking-wide uppercase mb-2">Ergonomic Ritual Accessories</p>
            <div class="text-[#2A4331] font-mono font-bold text-xs mb-4">
                $18.00
            </div>
        </div>
        <div>
            <a href="#" class="block w-full text-center py-2.5 bg-brandGreen hover:bg-brandGreenDark text-white text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all no-underline">
                <?php esc_html_e( 'Complete Ritual', 'xmushroom' ); ?>
            </a>
        </div>
    </div>
    <?php
}
?>

<!-- FAQS ACCORDION SECTION -->
<section class="py-20 bg-brandBgAlt border-b border-brandBorder text-center">
    <div class="w-full max-w-4xl mx-auto px-6 space-y-12 text-left">
        <div class="space-y-3 text-center">
            <span class="text-[9px] bg-brandGreen/10 border border-brandGreen/20 text-brandGreen px-3 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
                <?php esc_html_e( 'Scientific FAQ', 'xmushroom' ); ?>
            </span>
            <h2 class="text-3xl font-serif font-semibold text-brandBrown tracking-tight leading-tight m-0">
                <?php esc_html_e( 'Answers From Our Apothecaries', 'xmushroom' ); ?>
            </h2>
        </div>

        <div class="space-y-4 max-w-2xl mx-auto">
            <div class="border border-brandBorder rounded-xl bg-white p-5 space-y-2">
                <h4 class="text-sm font-bold text-brandBrown m-0"><?php esc_html_e( 'How does functional coffee protect gastric comfort?', 'xmushroom' ); ?></h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans m-0">
                    <?php esc_html_e( 'Coffee beans contain heavy concentrations of organic acids that irritate the delicate lining of the stomach. XMushroom includes concentrated Siberian Chaga, which is highly alkaline and rich in restorative enzymes that actively soothe stomach stress.', 'xmushroom' ); ?>
                </p>
            </div>
            <div class="border border-brandBorder rounded-xl bg-white p-5 space-y-2">
                <h4 class="text-sm font-bold text-brandBrown m-0"><?php esc_html_e( 'What is the dosage level of functional mushrooms in each serving?', 'xmushroom' ); ?></h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans m-0">
                    <?php esc_html_e( 'Every tablespoon (6g) serving contains exactly 1500mg of organic, third-party certified adaptogens inside, comprising 100% active fruiting bodies of Lion\'s Mane, Cordyceps, Reishi, and Chaga.', 'xmushroom' ); ?>
                </p>
            </div>
            <div class="border border-brandBorder rounded-xl bg-white p-5 space-y-2">
                <h4 class="text-sm font-bold text-brandBrown m-0"><?php esc_html_e( 'Is there a mushroom flavor inside the drink?', 'xmushroom' ); ?></h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans m-0">
                    <?php esc_html_e( 'Absolutely none. We extract and purify our mushroom ingredients so that the bitter earthy flavors are non-existent. You will fully inhale warm dark roasted coffee beans and organic Ecuadorian cocoa notes.', 'xmushroom' ); ?>
                </p>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
