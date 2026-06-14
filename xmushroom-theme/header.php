<!DOCTYPE html>
<html <?php language_attributes(); ?> class="scroll-smooth">
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>
<body <?php body_class( 'min-h-screen bg-brandBgLight text-brandBrown flex flex-col font-sans relative antialiased' ); ?>>
<?php wp_body_open(); ?>

<!-- 20% DISCOUNT SITE-WIDE PROMO BAR -->
<div class="bg-brandGreen text-brandBgLight text-[11px] font-bold py-2 px-4 text-center border-b border-brandGreenDark uppercase tracking-widest font-mono shrink-0 flex items-center justify-center gap-1.5 z-40 relative">
    <i data-lucide="sparkles" class="w-3.5 h-3.5 text-brandGold animate-pulse"></i>
    <span><?php esc_html_e( 'Upgrade your morning ritual today. Save 20% + Enjoy free shipping instantly using: ', 'xmushroom' ); ?></span>
    <span class="bg-brandBorder text-brandGreen px-1.5 py-0.5 rounded font-bold font-sans">XM20</span>
</div>

<!-- HEADER / NAVIGATION BAR -->
<header class="sticky top-0 left-0 right-0 z-40 bg-brandBgLight/95 backdrop-blur-md border-b border-brandBorder shadow-xs shrink-0">
    <div class="w-full max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        
        <!-- Logo Element & WordPress Custom Logo hooks -->
        <div class="flex items-center gap-2 group">
            <?php 
            if ( has_custom_logo() ) {
                the_custom_logo();
            } else {
                ?>
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="flex items-center gap-2 cursor-pointer group no-underline text-brandBrown">
                    <div class="w-9 h-9 rounded-full bg-brandGreen text-[#FDFBF7] flex items-center justify-center font-bold relative border border-brandGold transition-transform group-hover:rotate-12 duration-300">
                        <i data-lucide="coffee" class="w-5 h-5"></i>
                    </div>
                    <span class="font-extrabold text-sm tracking-widest uppercase text-brandBrown"><?php bloginfo( 'name' ); ?></span>
                </a>
                <?php
            }
            ?>
        </div>

        <!-- Desktop Navigation: WordPress WP_NAV_MENU with fallback list -->
        <nav class="hidden md:flex items-center gap-6 text-[11px] uppercase tracking-wider font-bold text-gray-600">
            <?php
            if ( has_nav_menu( 'primary' ) ) {
                wp_nav_menu( array(
                    'theme_location' => 'primary',
                    'container'      => false,
                    'menu_class'     => 'flex items-center gap-6 list-none m-0 p-0',
                    'fallback_cb'    => false,
                ) );
            } else {
                // Fallback elegant hardcoded presentation to preserve standard application structure
                ?>
                <ul class="flex items-center gap-6 list-none m-0 p-0">
                    <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-brandGreen font-bold underline underline-offset-4 decoration-2 no-underline hover:text-brandGreen"><?php esc_html_e( 'Home', 'xmushroom' ); ?></a></li>
                    <li><a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="no-underline text-gray-600 hover:text-brandGreen"><?php esc_html_e( 'Special Blend (Shop)', 'xmushroom' ); ?></a></li>
                    <li><a href="#ingredients-showcase" class="no-underline text-gray-600 hover:text-brandGreen"><?php esc_html_e( 'Adaptogens', 'xmushroom' ); ?></a></li>
                    <li><a href="#benefits-section" class="no-underline text-gray-600 hover:text-brandGreen"><?php esc_html_e( 'Benefits', 'xmushroom' ); ?></a></li>
                </ul>
                <?php
            }
            ?>
        </nav>

        <!-- Action hubs (WooCommerce Cart integration and AI consultation triggers) -->
        <div class="flex items-center gap-3">
            <!-- Simple floating triggers hook/CTA inside Header -->
            <a href="#xapothecary-quiz-root" class="px-3 py-1.5 border border-brandBorder hover:border-brandGreen rounded-xl text-[10px] font-bold text-gray-700 hover:text-black flex items-center gap-1 bg-white no-underline">
                <i data-lucide="brain" class="w-3 h-3 text-brandGold animate-pulse"></i>
                <span class="hidden sm:inline"><?php esc_html_e( 'Wellness Quiz', 'xmushroom' ); ?></span>
            </a>

            <!-- WooCommerce Floating Header Cart Link -->
            <?php 
            if ( class_exists( 'WooCommerce' ) ) {
                xmushroom_header_cart(); 
            } else {
                ?>
                <a href="#" class="relative w-10 h-10 rounded-xl bg-brandGreen text-white flex items-center justify-center shadow-md shadow-brandGreen/10">
                    <i data-lucide="shopping-bag" class="w-4.5 h-4.5"></i>
                </a>
                <?php
            }
            ?>
        </div>
    </div>
</header>
