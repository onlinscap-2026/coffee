<?php
/**
 * The template for displaying the theme footer
 *
 * Contains the closing of body and all content after header.
 *
 * @package XMushroom
 * @since 1.0.0
 */
?>

<footer class="bg-white border-t border-brandBorder py-16 text-left shrink-0">
    <div class="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <!-- Corporate Identity column -->
        <div class="space-y-4">
            <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-[#2A4331] text-[#FDFBF7] flex items-center justify-center font-bold border border-[#D4AF37]">
                    <i data-lucide="coffee" class="w-4.5 h-4.5"></i>
                </div>
                <span class="font-extrabold text-xs tracking-widest uppercase text-brandBrown"><?php bloginfo( 'name' ); ?></span>
            </div>
            <p class="text-xs text-gray-500 leading-relaxed font-sans max-w-xs">
                <?php bloginfo( 'description' ); ?>
            </p>
            <div class="flex items-center gap-3">
                <a href="#" class="w-7 h-7 bg-brandBgAlt rounded-full flex items-center justify-center text-brandGreen hover:bg-brandGreen hover:text-white transition-colors">
                    <i data-lucide="instagram" class="w-4 h-4"></i>
                </a>
                <a href="#" class="w-7 h-7 bg-brandBgAlt rounded-full flex items-center justify-center text-brandGreen hover:bg-brandGreen hover:text-white transition-colors">
                    <i data-lucide="twitter" class="w-4 h-4"></i>
                </a>
            </div>
        </div>

        <!-- Dynamic Menu / Static Fallback Links column -->
        <div class="space-y-4">
            <h5 class="text-xs font-bold uppercase tracking-widest text-[#2D241E]"><?php esc_html_e( 'Organic Collections', 'xmushroom' ); ?></h5>
            <?php
            if ( has_nav_menu( 'footer' ) ) {
                wp_nav_menu( array(
                    'theme_location' => 'footer',
                    'container'      => false,
                    'menu_class'     => 'space-y-2 list-none m-0 p-0 text-xs text-gray-550',
                    'fallback_cb'    => false,
                ) );
            } else {
                ?>
                <ul class="space-y-2 list-none m-0 p-0 text-xs text-gray-550">
                    <li><a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="text-gray-500 hover:text-brandGreen no-underline"><?php esc_html_e( 'The Original Blend (30 Servings)', 'xmushroom' ); ?></a></li>
                    <li><a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="text-gray-500 hover:text-brandGreen no-underline"><?php esc_html_e( 'Raw Lions Mane Apothecary Pack', 'xmushroom' ); ?></a></li>
                    <li><a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="text-gray-500 hover:text-brandGreen no-underline"><?php esc_html_e( 'Pristine Cordyceps Energy Refills', 'xmushroom' ); ?></a></li>
                </ul>
                <?php
            }
            ?>
        </div>

        <!-- Botanical Disclaimers columns -->
        <div class="space-y-4 md:col-span-2">
            <h5 class="text-xs font-bold uppercase tracking-widest text-[#2D241E]"><?php esc_html_e( 'Medical & Adaptogenic Proviso', 'xmushroom' ); ?></h5>
            <p class="text-[10px] text-gray-400 leading-relaxed font-sans">
                <?php esc_html_e( '* These assertions have not been evaluated by the Food and Drug Administration. This adaptogen-infused product is not designed to diagnose, medicate, remedy, or prevent metabolic complications or neurological stressors. Please consult your physician prior to switching high-acid caffeine with organic concentrated fungi.', 'xmushroom' ); ?>
            </p>
            <div class="pt-4 border-t border-brandBorder flex flex-col md:flex-row justify-between text-[11px] text-gray-400 gap-4">
                <span>&copy; <?php echo date('Y'); ?> <?php bloginfo( 'name' ); ?>. <?php esc_html_e( 'All rights reserved.', 'xmushroom' ); ?></span>
                <div class="flex gap-4">
                    <a href="#" class="hover:text-brandGreen no-underline text-gray-400"><?php esc_html_e( 'Privacy Protocol', 'xmushroom' ); ?></a>
                    <a href="#" class="hover:text-brandGreen no-underline text-gray-400"><?php esc_html_e( 'Terms of Service', 'xmushroom' ); ?></a>
                </div>
            </div>
        </div>
    </div>
</footer>

<!-- AURA STOMMELIER FLOATING CHAT BUBBLE RIG -->
<div class="fixed bottom-6 right-6 z-40 bg-brandGreen text-[#FDFBF7] border border-brandGold w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer group" onclick="toggleWpAuraDrawer()">
    <div class="absolute inset-0 rounded-full border border-green-400 scale-100 group-hover:scale-130 opacity-70 group-hover:opacity-0 transition-all duration-700"></div>
    <i data-lucide="message-square" class="w-6 h-6"></i>
    <span class="absolute -top-2 -left-6 bg-brandGold text-white font-mono font-bold text-[8px] uppercase tracking-wider py-0.5 px-1.5 rounded-full shadow-md whitespace-nowrap">
        Aura AI
    </span>
</div>

<!-- AURA DRAWER DIALOG VIEWPORT -->
<div class="fixed bottom-24 right-6 z-50 w-full max-w-xs md:max-w-md h-96 bg-[#FDFBF7] border border-brandBorder rounded-2xl shadow-xl flex flex-col overflow-hidden hidden" id="wp-aura-drawer-root">
    <div class="p-3 bg-brandGreen text-[#FDFBF7] flex items-center justify-between border-b border-[#1E3524]/20">
        <div class="flex items-center gap-2">
            <i data-lucide="coffee" class="w-4 h-4 text-brandGold"></i>
            <span class="font-serif font-bold text-xs">Consulting Aura Sommelier</span>
        </div>
        <button type="button" onclick="toggleWpAuraDrawer()" class="p-1 rounded-full text-[#F9F7F2] hover:bg-[#1E3524] transition-all">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
    </div>
    <div class="flex-1 p-4 overflow-y-auto space-y-3 bg-white" id="wp-aura-drawer-chat-log">
        <div class="bg-brandBgAlt text-brandBrown p-3 rounded-xl rounded-tl-none border border-brandBorder text-xs max-w-[85%] leading-relaxed">
            Salutations! Ask me about clean sustained hours, gut alkalinity, or organic Chaga ingredients.
        </div>
    </div>
    <div class="p-2 bg-brandBgAlt border-t border-brandBorder flex gap-2">
        <input type="text" id="wp-aura-drawer-input" placeholder="Ask about focus, cortisol curves..." class="flex-1 bg-white border border-brandBorder rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brandGreen" onkeydown="if(event.key === 'Enter') handleWpAuraDrawerQuery()">
        <button type="button" onclick="handleWpAuraDrawerQuery()" class="p-2 bg-brandGreen text-white rounded-xl hover:bg-brandGreenDark transition-all">
            <i data-lucide="send" class="w-3.5 h-3.5"></i>
        </button>
    </div>
</div>

<?php wp_footer(); ?>
</body>
</html>
