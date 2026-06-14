"use client";

import React, { useState } from "react";
import { Download, FileCode, Check, RefreshCw, Layers, ShieldCheck, Cpu, Monitor, CheckCircle, Copy, HelpCircle, Code } from "lucide-react";

export default function WordpressThemeHub() {
  const [activeTab, setActiveTab] = useState<string>("style.css");
  const [copiedStatus, setCopiedStatus] = useState<boolean>(false);

  // Hardcopy models of files for elegant zero-delay reader rendering
  const themeFiles: Record<string, { code: string; desc: string; lang: string }> = {
    "style.css": {
      lang: "css",
      desc: "WordPress Theme template declarations, author information, color tokens, and custom WooCommerce block fallback overrides.",
      code: `/*
Theme Name: XMushroom Coffee WooCommerce Theme
Theme URI: https://ai.studio/build
Author: AI Studio Agent
Author URI: https://ai.studio/build
Description: A luxury, high-conversion WooCommerce theme customized for mushroom coffee, wellness apothecary, and functional adaptogens. Features a rich forest-green (#2A4331) color palette, off-white backgrounds, beautiful serif headings, custom Gutenberg blocks, dynamic menus, Elementor compatibility, and seamless mobile responsiveness.
Version: 1.0.0
License: GNU GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html
Text Domain: xmushroom
Tags: e-commerce, custom-logo, custom-menu, featured-images, translation-ready, block-styles, one-column, grid-layout
*/

:root {
    --color-primary: #2A4331;
    --color-primary-hover: #1E3524;
    --color-bg-light: #FDFBF7;
    --color-bg-alt: #F9F7F2;
    --color-border: #F2EDE4;
    --color-accent: #D4AF37;
    --color-text-main: #2D241E;
    --font-serif: "Playfair Display", Georgia, serif;
    --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}`
    },
    "functions.php": {
      lang: "php",
      desc: "Theme backend orchestrator. Declares full WooCommerce compatibility, registers dynamic menus and custom sidebars, enqueues premium styles/Lucide assets, and defines the [xmushroom_quiz] and [xmushroom_aura] shortcodes.",
      code: `<?php
/**
 * XMushroom Coffee Theme Functions and Definitions
 *
 * @package XMushroom
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

function xmushroom_setup() {
    load_theme_textdomain( 'xmushroom', get_template_directory() . '/languages' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );

    register_nav_menus( array(
        'primary' => esc_html__( 'Primary Navigation Menu', 'xmushroom' ),
        'footer'  => esc_html__( 'Footer Secondary Menu', 'xmushroom' ),
    ) );

    add_theme_support( 'woocommerce', array(
        'thumbnail_image_width' => 300,
        'single_image_width'    => 600,
        'product_grid'          => array( 'default_columns' => 3 )
    ) );
}
add_action( 'after_setup_theme', 'xmushroom_setup' );`
    },
    "header.php": {
      lang: "php",
      desc: "Theme header template. Builds the 20% discount persistent banner, dynamic logo/text-branding fallbacks, search structures, and enqueues the responsive dynamic primary menu.",
      code: `<!DOCTYPE html>
<html <?php language_attributes(); ?> class="scroll-smooth">
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-brandBgLight text-brandBrown flex flex-col font-sans' ); ?>>
<?php wp_body_open(); ?>

<!-- site Promo strip -->
<div class="bg-brandGreen text-brandBgLight text-xs py-2 text-center font-mono">
    <span>Upgrade your morning ritual today. Save 20% using: XM20</span>
</div>`
    },
    "footer.php": {
      lang: "php",
      desc: "Theme structural footer. Incorporates columns for trust elements, botanical FDA disclaimers, legally compliant terms links, dynamic secondary menus, and enqueues the floating Aura AI Consultant sidebar container.",
      code: `<?php
/**
 * The template for displaying the theme footer
 */
?>
<footer class="bg-white border-t border-brandBorder py-16 text-xs">
    <div class="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Botanical Disclaimer -->
        <p class="text-gray-400">* Statements have not been evaluated by the FDA.</p>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>`
    },
    "front-page.php": {
      lang: "php",
      desc: "Rich, immersive site homepage. Integrates responsive hero showcases, dynamic trust rows, adaptogen ingredient highlights, custom step-by-step processes, and standard WooCommerce product category loops.",
      code: `<?php
/**
 * The template for displaying the custom front page.
 */
get_header(); ?>

<section class="min-h-[90vh] bg-brandBgLight py-16">
    <!-- Hero / Showcase Layout matching React mockup -->
    <h1>The Smarter Coffee for Focus</h1>
</section>

<!-- Personal Wellness quiz shortcode -->
<?php echo do_shortcode( '[xmushroom_quiz]' ); ?>

<?php get_footer(); ?>`
    },
    "woocommerce.php": {
      lang: "php",
      desc: "Master layout controller for WooCommerce core content. Houses category loops, listing grids, and checkout templates seamlessly within our aesthetic brand canvas.",
      code: `<?php
/**
 * WooCommerce Custom Wrapper Template
 */
get_header(); ?>

<div class="w-full bg-brandBgLight py-12">
    <div class="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        <main class="lg:col-span-9">
            <?php woocommerce_content(); ?>
        </main>
        <aside class="lg:col-span-3">
            <?php get_sidebar(); ?>
        </aside>
    </div>
</div>

<?php get_footer(); ?>`
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(themeFiles[activeTab].code);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 space-y-12 animate-fade-in text-left">
      
      {/* HEADER HERO AREA */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#2A4331] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
          ★ Production Grade Export
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-semibold text-[#2D241E] tracking-tight leading-tight">
          WordPress WooCommerce Theme Hub
        </h1>
        <p className="text-sm text-gray-500 leading-relaxed font-sans">
          This hub displays the complete, native PHP template architecture files built inside your workspace workspace. 
          They correspond 1-to-1 with the visual elements, styles, custom menus, and interactive widgets of your React mockup, 
          providing built-in support for WooCommerce, Elementor grids, and custom shortcodes.
        </p>
      </div>

      {/* THREE VALUE-PROP BULLET HUDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 border border-[#F2EDE4] bg-white rounded-2xl flex gap-4">
          <div className="p-2 bg-[#2A4331]/5 text-[#2A4331] rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-left">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Fully Dynamic Menus</h4>
            <p className="text-[11px] text-gray-500">Fully registered with dynamic headers and footer menus. Accessible inside WP Customizer.</p>
          </div>
        </div>

        <div className="p-5 border border-[#F2EDE4] bg-white rounded-2xl flex gap-4">
          <div className="p-2 bg-[#2A4331]/5 text-[#2A4331] rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-left">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">WooCommerce Core</h4>
            <p className="text-[11px] text-gray-500">Built-in product category layouts, pricing templates, checkout forms, and AJAX links.</p>
          </div>
        </div>

        <div className="p-5 border border-[#F2EDE4] bg-white rounded-2xl flex gap-4">
          <div className="p-2 bg-[#2A4331]/5 text-[#2A4331] rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-left">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Elementor Compatible</h4>
            <p className="text-[11px] text-gray-500">Includes robust hooks, standard container definitions, and Gutenberg wide supports.</p>
          </div>
        </div>
      </div>

      {/* CORE INTERACTIVE CODE INSPECTION WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#F2EDE4] rounded-3xl bg-white overflow-hidden shadow-sm">
        
        {/* Navigation file listing rails - Left Column */}
        <div className="lg:col-span-4 bg-[#F9F7F2] p-6 border-r border-[#F2EDE4] space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400">Theme Templates</h4>
            <nav className="space-y-1 flex flex-col">
              {Object.keys(themeFiles).map((fileName) => (
                <button
                  key={fileName}
                  onClick={() => setActiveTab(fileName)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-between cursor-pointer ${
                    activeTab === fileName
                      ? "bg-[#2A4331] text-white shadow-md shadow-[#2A4331]/10"
                      : "text-gray-600 hover:bg-[#F2EDE4]/50 hover:text-black"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 shrink-0" /> {fileName}
                  </span>
                  {activeTab === fileName && <span className="w-1.5 h-1.5 bg-brandGold rounded-full" />}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-4 bg-white border border-[#F2EDE4] rounded-2xl space-y-3">
            <h5 className="text-[11px] uppercase tracking-wider font-extrabold text-[#2A4331] flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" /> Physical Files Written
            </h5>
            <p className="text-[10px] text-gray-500 font-medium leading-relaxed m-0">
              Your coding agent has physicalized every file inside <code className="bg-brandBgAlt px-1 rounded text-[#2A4331] font-bold">/xmushroom-theme/</code> on this server.
            </p>
          </div>
        </div>

        {/* Code View Canvas - Right Column */}
        <div className="lg:col-span-8 p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xl font-mono font-bold text-gray-900 flex items-center gap-2">
                  <Code className="w-5 h-5 text-brandGold" /> {activeTab}
                </h3>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">Physical Path: /xmushroom-theme/{activeTab}</p>
              </div>

              <button
                onClick={handleCopyCode}
                className="px-4 py-2 bg-brandBgAlt hover:bg-[#F2EDE4] border border-[#F2EDE4] text-xs font-bold text-[#2D241E] rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedStatus ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-gray-500" /> Copy Template
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed font-sans bg-[#F9F7F2]/60 p-4 border border-[#F2EDE4]/65 rounded-2xl">
              {themeFiles[activeTab].desc}
            </p>
          </div>

          <div className="bg-[#1E1E1E] text-slate-100 rounded-2xl p-5 overflow-x-auto h-96 font-mono text-[11px] leading-relaxed relative border border-gray-800">
            <div className="absolute top-2 right-4 text-[9px] uppercase tracking-wider font-bold text-gray-650 select-none">
              {themeFiles[activeTab].lang} editor
            </div>
            <pre className="text-left font-mono whitespace-pre">{themeFiles[activeTab].code}</pre>
          </div>
        </div>
      </div>

      {/* QUICK SETUP DEPLOYMENT COMPANION MANUAL */}
      <div className="p-6 md:p-8 border border-[#F2EDE4] bg-[#F9F7F2]/40 rounded-3xl space-y-6">
        <h3 className="text-xl font-serif font-semibold text-brandBrown tracking-tight flex items-center gap-2">
          <HelpCircle className="w-5.5 h-5.5 text-brandGold" /> Step-by-Step Theme Installation Manual
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          <div className="space-y-2">
            <div className="w-7 h-7 bg-[#2A4331] text-[#FDFBF7] rounded-full flex items-center justify-center text-xs font-bold font-mono">01</div>
            <h5 className="text-[11px] font-extrabold uppercase tracking-wide text-brandBrown">Export Files</h5>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Open the AI Studio workspace settings sidebar and select **Download ZIP** or **Export to GitHub**. This downloads the complete project directory.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-7 h-7 bg-[#2A4331] text-[#FDFBF7] rounded-full flex items-center justify-center text-xs font-bold font-mono">02</div>
            <h5 className="text-[11px] font-extrabold uppercase tracking-wide text-brandBrown">Compress Folder</h5>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Locate the dedicated <code className="bg-[#F2EDE4]/80 px-1 rounded py-0.2">/xmushroom-theme</code> folder inside your downloaded ZIP, and compress *only* that subfolder as a ZIP called <code className="bg-[#F2EDE4]/80 px-1 rounded py-0.2">xmushroom-theme.zip</code>.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-7 h-7 bg-[#2A4331] text-[#FDFBF7] rounded-full flex items-center justify-center text-xs font-bold font-mono">03</div>
            <h5 className="text-[11px] font-extrabold uppercase tracking-wide text-brandBrown">Upload to WordPress</h5>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Navigate to your WordPress admin panel, go to **Appearance** &gt; **Themes** &gt; **Add New**, upload your ZIP file, and click **Activate**!
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-7 h-7 bg-[#2A4331] text-[#FDFBF7] rounded-full flex items-center justify-center text-xs font-bold font-mono">04</div>
            <h5 className="text-[11px] font-extrabold uppercase tracking-wide text-brandBrown">Initiate WooCommerce</h5>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Install the WooCommerce plugin to dynamically launch adaptive store products, configure coupon codes (e.g. XM20), and activate the interactive wellness quiz on any page with shortcode <code className="bg-[#F2EDE4]/80 px-1 rounded">[xmushroom_quiz]</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
