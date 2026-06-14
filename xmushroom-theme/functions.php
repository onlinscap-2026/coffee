<?php
/**
 * XMushroom Coffee Theme Functions and Definitions
 *
 * @package XMushroom
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

/**
 * Basic Theme Setup Features
 */
function xmushroom_setup() {
    // Make theme available for translation.
    load_theme_textdomain( 'xmushroom', get_template_directory() . '/languages' );

    // Add default posts and comments RSS feed links to head.
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title.
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails on posts and pages.
    add_theme_support( 'post-thumbnails' );

    // Register active dynamic menu locations.
    register_nav_menus( array(
        'primary' => esc_html__( 'Primary Navigation Menu', 'xmushroom' ),
        'footer'  => esc_html__( 'Footer Secondary Menu', 'xmushroom' ),
    ) );

    // Switch default core markup for search form, comment form, etc. to output valid HTML5.
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );

    // Add theme support for Custom Logo.
    add_theme_support( 'custom-logo', array(
        'height'      => 80,
        'width'       => 240,
        'flex-width'  => true,
        'flex-height' => true,
    ) );

    // Add theme support for wide/full alignment elements inside Gutenberg.
    add_theme_support( 'align-wide' );

    // Declare WooCommerce Integration Support.
    add_theme_support( 'woocommerce', array(
        'thumbnail_image_width' => 300,
        'single_image_width'    => 600,
        'product_grid'          => array(
            'default_columns' => 3,
            'min_columns'     => 1,
            'max_columns'     => 4,
            'default_rows'    => 4,
            'min_rows'        => 1,
            'max_rows'        => 10,
        ),
    ) );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );
}
add_action( 'after_setup_theme', 'xmushroom_setup' );

/**
 * Register Widget Areas / Sidebars
 */
function xmushroom_widgets_init() {
    register_sidebar( array(
        'name'          => esc_html__( 'Shop Sidebar', 'xmushroom' ),
        'id'            => 'shop-sidebar',
        'description'   => esc_html__( 'Add widgets here to display on product category and shop listing loops.', 'xmushroom' ),
        'before_widget' => '<section id="%1$s" class="widget %2$s p-5 bg-white border border-[#F2EDE4] rounded-2xl mb-6">',
        'after_widget'  => '</section>',
        'before_title'  => '<h4 class="widget-title text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">',
        'after_title'   => '</h4>',
    ) );

    register_sidebar( array(
        'name'          => esc_html__( 'Footer Sidebar One', 'xmushroom' ),
        'id'            => 'footer-sidebar-1',
        'description'   => esc_html__( 'Shows in the footer grid row.', 'xmushroom' ),
        'before_widget' => '<div id="%1$s" class="footer-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h5 class="font-bold text-xs uppercase tracking-widest text-[#2D241E] mb-4">',
        'after_title'   => '</h5>',
    ) );
}
add_action( 'widgets_init', 'xmushroom_widgets_init' );

/**
 * Enqueue scripts and styles.
 */
function xmushroom_scripts() {
    // Load typography fonts (Google Fonts Inter and Playfair Display pairing)
    wp_enqueue_style( 'xmushroom-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=JetBrains+Mono:wght@700&display=swap', array(), null );

    // Enqueue primary stylesheet
    wp_enqueue_style( 'xmushroom-root-style', get_stylesheet_uri(), array(), '1.0.0' );

    // Tailored UI Assets - Includes CDN builds of Lucide Icons and Tailwind utility fallback for pristine front-end display.
    wp_enqueue_script( 'xmushroom-lucide', 'https://unpkg.com/lucide@latest', array(), null, true );
    wp_enqueue_script( 'xmushroom-tailwind-cdn', 'https://cdn.tailwindcss.com', array(), null, false );

    // Inject customization script for Tailwind to match exactly our custom color variables
    wp_add_inline_script( 'xmushroom-tailwind-cdn', "
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brandGreen: '#2A4331',
                        brandGreenDark: '#1E3524',
                        brandBgLight: '#FDFBF7',
                        brandBgAlt: '#F9F7F2',
                        brandBorder: '#F2EDE4',
                        brandGold: '#D4AF37',
                        brandBrown: '#2D241E',
                    },
                    fontFamily: {
                        serif: ['Google Sans', 'Playfair Display', 'Georgia', 'serif'],
                        sans: ['Inter', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    }
                }
            }
        }
    ", 'after' );

    // Enqueue custom interaction script for our AJAX nodes, drawers, and modal triggers.
    wp_enqueue_script( 'xmushroom-interactive', get_template_directory_uri() . '/js/theme-interactive.js', array('jquery'), '1.0.0', true );

    // Standard WordPress comment reply script
    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }
}
add_action( 'wp_enqueue_scripts', 'xmushroom_scripts' );

/**
 * Dynamic Ajax Mini-Cart Count Updates
 */
function xmushroom_cart_link_fragment( $fragments ) {
    global $woocommerce;
    ob_start();
    ?>
    <span class="cart-contents-count absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-white font-mono font-bold text-[9px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
        <?php echo esc_html( $woocommerce->cart->get_cart_contents_count() ); ?>
    </span>
    <?php
    $fragments['span.cart-contents-count'] = ob_get_clean();
    return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'xmushroom_cart_link_fragment' );

/**
 * Premium Feature Shortcode: Apothecary Wellness Profiler [xmushroom_quiz]
 * Allows inserting our fully responsive interactive health profiler anywhere.
 */
function xmushroom_quiz_shortcode() {
    ob_start();
    ?>
    <div class="xmushroom-quiz-container w-full max-w-2xl mx-auto rounded-2xl bg-[#FDFBF7] border border-[#F2EDE4] overflow-hidden shadow-md my-8 text-left" id="xapothecary-quiz-root">
        <!-- Step 1: Introductions -->
        <div class="p-8 space-y-6" id="quiz-step-intro">
            <span class="text-[9px] bg-brandGreen/10 border border-brandGreen/20 text-brandGreen px-3 py-1 rounded-full uppercase tracking-widest font-mono font-bold">Profiler V1.0</span>
            <h3 class="text-3xl font-serif text-brandBrown leading-tight">Apothecary Wellness Profiler</h3>
            <p class="text-xs text-gray-500 leading-relaxed">
                Configure your cortisol curves, mitigate afternoon concentration fatigue, and discover your therapeutic mushrooms ratio in under ninety seconds.
            </p>
            <button type="button" class="px-6 py-3 bg-brandGreen hover:bg-brandGreenDark text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md" onclick="switchQuizStep('q1')">
                Initiate Profiler
            </button>
        </div>

        <!-- Question 1 -->
        <div class="p-6 space-y-6 hidden" id="quiz-step-q1">
            <div class="flex justify-between items-center border-b border-brandBorder pb-4">
                <span class="text-[10px] bg-brandGreen text-white px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">Step 1 of 3</span>
                <p class="text-xs text-gray-400">Habit Check</p>
            </div>
            <h4 class="text-lg font-bold text-brandBrown">What is your current morning stimulant routine?</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectQuizOption('routine', 'high-caffeine')">
                    <span class="font-bold text-xs block text-brandBrown">High Caffeine Coffee</span>
                    <span class="text-[10px] text-gray-450">Multiple strong espresso extractions daily.</span>
                </button>
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectQuizOption('routine', 'decaf')">
                    <span class="font-bold text-xs block text-brandBrown">Decaf or Light Tea</span>
                    <span class="text-[10px] text-gray-450">Seeking taste without nervous irritation.</span>
                </button>
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectQuizOption('routine', 'fasting')">
                    <span class="font-bold text-xs block text-brandBrown">Strict Fasting / Water</span>
                    <span class="text-[10px] text-gray-450">Delaying food, using zero-added calories.</span>
                </button>
            </div>
        </div>

        <!-- Question 2 -->
        <div class="p-6 space-y-6 hidden" id="quiz-step-q2">
            <div class="flex justify-between items-center border-b border-brandBorder pb-4">
                <span class="text-[10px] bg-brandGreen text-white px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">Step 2 of 3</span>
                <p class="text-xs text-gray-400">Energy Vulnerability Check</p>
            </div>
            <h4 class="text-lg font-bold text-brandBrown">When does your focus experience the heaviest degradation?</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectQuizOption('crash', 'immediate')">
                    <span class="font-bold text-xs block text-brandBrown">Immediately After Drinking</span>
                    <span class="text-[10px] text-gray-450">Sudden rapid heart rate followed by high exhaustion.</span>
                </button>
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectQuizOption('crash', 'pm-dip')">
                    <span class="font-bold text-xs block text-brandBrown">The 2:00 PM Slump</span>
                    <span class="text-[10px] text-gray-450">Intense cognitive fog, low work output.</span>
                </button>
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectQuizOption('crash', 'sustained')">
                    <span class="font-bold text-xs block text-brandBrown">Sustained Balance</span>
                    <span class="text-[10px] text-gray-450">You feel overall normal, simply wishing for cleaner health inputs.</span>
                </button>
            </div>
        </div>

        <!-- Question 3 -->
        <div class="p-6 space-y-6 hidden" id="quiz-step-q3">
            <div class="flex justify-between items-center border-b border-brandBorder pb-4">
                <span class="text-[10px] bg-brandGreen text-white px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">Step 3 of 3</span>
                <p class="text-xs text-gray-400">Holistic Goal</p>
            </div>
            <h4 class="text-lg font-bold text-brandBrown">What is your primary adaptogenic focus goal today?</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectAndSubmitGoal('High Neuro-Focus')">
                    <span class="font-bold text-xs block text-brandBrown">Extreme Mental Focus</span>
                    <span class="text-[10px] text-gray-450">Tuning neuro-pathways via Lion's Mane.</span>
                </button>
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectAndSubmitGoal('Adrenal Healing & Reset')">
                    <span class="font-bold text-xs block text-brandBrown">Adrenal / Stress Repair</span>
                    <span class="text-[10px] text-gray-450">Re-stabilizing high cortisol triggers with Reishi.</span>
                </button>
                <button type="button" class="p-4 border border-brandBorder hover:border-brandGreen hover:bg-brandBgAlt rounded-xl text-left transition-all" onclick="selectAndSubmitGoal('Physical Stamina Surge')">
                    <span class="font-bold text-xs block text-brandBrown">Physical Stamina Booster</span>
                    <span class="text-[10px] text-gray-450">Optimizing oxygen uptake with Cordyceps.</span>
                </button>
            </div>
        </div>

        <!-- Results Block -->
        <div class="p-8 space-y-6 hidden" id="quiz-step-results">
            <div class="text-center space-y-3 p-6 bg-brandBgAlt rounded-2xl border border-brandBorder relative overflow-hidden">
                <div class="w-12 h-12 bg-brandGreen text-brandBgAlt rounded-full flex items-center justify-center mx-auto shadow-md">
                    <i data-lucide="award" class="w-6 h-6 text-brandGold"></i>
                </div>
                <h4 class="text-[14px] uppercase font-mono tracking-widest font-bold text-brandGreen" id="results-protocol-title">Calibrating...</h4>
                <h5 class="text-xl font-serif text-brandBrown" id="results-headline">Adapto-Ratio Activated</h5>
                <p class="text-xs text-gray-600 max-w-md mx-auto">
                    We have configured your optimal morning concentration multiplier. Your diagnostic blueprint suggests dynamic metabolic timing.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="p-4 border border-brandBorder rounded-xl bg-white space-y-2">
                    <h6 class="text-[10px] uppercase font-bold tracking-wider text-brandGreen flex items-center gap-1.5">
                        <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Primary Shield
                    </h6>
                    <h5 class="text-xs font-bold text-brandBrown" id="results-mush">Organic Lion's Mane</h5>
                    <p class="text-[10px] text-gray-500">Stimulates Neural Growth Factor levels to form new focus bridges without dopamine taxing.</p>
                </div>
                <div class="p-4 border border-brandBorder rounded-xl bg-white space-y-2">
                    <h6 class="text-[10px] uppercase font-bold tracking-wider text-brandGold flex items-center gap-1.5">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Energy Protocol
                    </h6>
                    <h5 class="text-xs font-bold text-brandBrown">Hot Water Decoupled Elixir</h5>
                    <p class="text-[10px] text-gray-500">Drink exactly 30 minutes following awakening. Sip smoothly over 15 minutes.</p>
                </div>
            </div>

            <div class="p-4 bg-brandGreen/5 border border-brandGreen/25 rounded-xl flex items-center justify-between gap-4">
                <div>
                    <h6 class="text-xs font-bold text-brandGreen">Save 20% on your Calibration Pack</h6>
                    <p class="text-[10px] text-gray-500">Your profile XM-99 qualifies for automated discount. Apply XM20 in your cart.</p>
                </div>
                <a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="py-2.5 px-4 bg-brandGreen hover:bg-brandGreenDark text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all text-center">
                    Retrieve Original Blend
                </a>
            </div>
        </div>
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode( 'xmushroom_quiz', 'xmushroom_quiz_shortcode' );


/**
 * Premium Feature Shortcode: Aura AI Sommelier Widget [xmushroom_aura]
 * Embeds a beautiful, fully interactive chatbot assistant that advises visitors on wellness.
 */
function xmushroom_aura_shortcode() {
    ob_start();
    ?>
    <div class="wp-aura-assistant border border-[#F2EDE4] rounded-2xl bg-[#FDFBF7] shadow-lg max-w-md mx-auto overflow-hidden text-left font-sans my-6" id="wp-aura-wrapper">
        <div class="p-4 bg-brandGreen text-[#FDFBF7] flex items-center justify-between border-b border-[#1E3524]/20">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-brandBgAlt flex items-center justify-center text-brandGreen border border-brandGold relative">
                    <i data-lucide="coffee" class="w-5 h-5"></i>
                    <span class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-brandGreen"></span>
                </div>
                <div>
                    <div class="flex items-center gap-1.5">
                        <h4 class="font-serif font-semibold text-sm tracking-wide text-white m-0">Aura</h4>
                        <span class="text-[9px] bg-brandGreenDark text-green-300 px-1.5 py-0.5 rounded font-mono uppercase">Wellness Expert</span>
                    </div>
                    <p class="text-[10px] text-brandBgAlt opacity-80 m-0">XMushroom Coffee Sommelier</p>
                </div>
            </div>
        </div>

        <div class="p-4 h-72 overflow-y-auto space-y-3 bg-white" id="wp-aura-chat-log">
            <div class="flex gap-2 justify-start">
                <div class="w-7 h-7 rounded-full bg-brandBrown text-white text-[10px] flex items-center justify-center font-bold">A</div>
                <div class="bg-brandBgAlt text-brandBrown p-3 rounded-2xl rounded-tl-none border border-brandBorder text-xs max-w-[80%] leading-relaxed">
                    Salutations! I am Aura, your companion sommelier. Ask me how functional Chaga, Cordyceps, and Lion's Mane help bypass high-acid caffeine tremors.
                </div>
            </div>
        </div>

        <div class="p-2 bg-brandBgAlt border-t border-brandBorder flex gap-2">
            <input type="text" id="wp-aura-user-node" placeholder="Type: 'How do I brew?' or 'Why Chaga?'" class="flex-1 bg-white border border-brandBorder rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-brandGreen" onkeydown="if(event.key === 'Enter') handleWpAuraQuery()">
            <button type="button" onclick="handleWpAuraQuery()" class="p-2 bg-brandGreen text-white rounded-xl hover:bg-brandGreenDark transition-all">
                <i data-lucide="send" class="w-3.5 h-3.5"></i>
            </button>
        </div>
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode( 'xmushroom_aura', 'xmushroom_aura_shortcode' );


/**
 * Add WooCommerce cart menu link directly into header layout helper.
 */
if ( ! function_exists( 'xmushroom_header_cart' ) ) {
    function xmushroom_header_cart() {
        if ( ! class_exists( 'WooCommerce' ) ) {
            return;
        }
        global $woocommerce;
        ?>
        <a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="relative w-10 h-10 rounded-xl bg-brandGreen text-white hover:bg-brandGreenDark flex items-center justify-center shadow-md shadow-brandGreen/10 transition-colors" title="<?php esc_attr_e( 'View your shopping cart', 'xmushroom' ); ?>">
            <i data-lucide="shopping-bag" class="w-4.5 h-4.5"></i>
            <span class="cart-contents-count absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-white font-mono font-bold text-[9px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                <?php echo esc_html( $woocommerce->get_cart_contents_count() ); ?>
            </span>
        </a>
        <?php
    }
}
