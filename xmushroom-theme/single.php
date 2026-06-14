<?php
/**
 * The template for displaying all single posts
 *
 * @package XMushroom
 * @since 1.0.0
 */

get_header(); ?>

<div class="w-full bg-brandBgLight py-12 md:py-18">
    <div class="w-full max-w-3xl mx-auto px-6 space-y-8">
        
        <?php
        if ( have_posts() ) :
            while ( have_posts() ) :
                the_post();
                ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class( 'space-y-6' ); ?>>
                    <!-- Article Meta Header -->
                    <header class="space-y-3 text-left border-b border-brandBorder pb-6">
                        <div class="flex items-center gap-2 text-[10px] font-mono font-bold text-brandGreen uppercase">
                            <span><?php the_category(', '); ?></span>
                            <span class="text-gray-300">•</span>
                            <span><?php the_time( get_option( 'date_format' ) ); ?></span>
                        </div>
                        <h1 class="text-3xl md:text-5xl font-serif font-semibold text-brandBrown tracking-tight leading-tight m-0">
                            <?php the_title(); ?>
                        </h1>
                        <div class="flex items-center gap-2 pt-2">
                            <div class="w-6 h-6 rounded-full bg-brandGreen/10 flex items-center justify-center font-bold text-brandGreen text-[10px]">
                                <?php echo esc_html( strtoupper( get_the_author_meta( 'first_name' ) ? substr( get_the_author_meta( 'first_name' ), 0, 1 ) : 'A' ) ); ?>
                            </div>
                            <span class="text-xs text-gray-500 font-medium"><?php echo esc_html__( 'By', 'xmushroom' ) . ' ' . get_the_author(); ?></span>
                        </div>
                    </header>

                    <!-- Featured Image support -->
                    <?php if ( has_post_thumbnail() ) : ?>
                        <div class="w-full h-80 rounded-2xl overflow-hidden border border-brandBorder shadow-sm relative">
                            <?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-full object-cover' ) ); ?>
                        </div>
                    <?php endif; ?>

                    <!-- Core formatted content -->
                    <div class="prose max-w-none text-xs text-gray-650 leading-relaxed text-left space-y-4">
                        <?php
                        the_content();

                        wp_link_pages( array(
                            'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'xmushroom' ),
                            'after'  => '</div>',
                        ) );
                        ?>
                    </div>

                    <!-- Article Tags -->
                    <?php if ( has_tag() ) : ?>
                        <div class="flex flex-wrap gap-2 pt-4 justify-start border-t border-brandBorder">
                            <?php the_tags( '<span class="text-[10px] bg-brandBgAlt text-brandBrown px-3 py-1 rounded-full font-mono font-bold border border-brandBorder">', '</span><span class="text-[10px] bg-brandBgAlt text-brandBrown px-3 py-1 rounded-full font-mono font-bold border border-brandBorder">', '</span>' ); ?>
                        </div>
                    <?php endif; ?>

                    <!-- Next/ Previous Navigation pagination controls -->
                    <div class="flex justify-between items-center py-6 border-t border-brandBorder mt-12 text-xs">
                        <div>
                            <?php 
                            $prev_post = get_previous_post();
                            if ( ! empty( $prev_post ) ) : ?>
                                <a href="<?php echo esc_url( get_permalink( $prev_post->ID ) ); ?>" class="text-gray-500 hover:text-brandGreen no-underline font-medium block text-left">
                                    <span class="text-[10px] text-gray-400 block font-normal uppercase tracking-wider"><?php esc_html_e( 'Previous Article', 'xmushroom' ); ?></span>
                                    <?php echo esc_html( get_the_title( $prev_post->ID ) ); ?>
                                </a>
                            <?php endif; ?>
                        </div>
                        <div>
                            <?php 
                            $next_post = get_next_post();
                            if ( ! empty( $next_post ) ) : ?>
                                <a href="<?php echo esc_url( get_permalink( $next_post->ID ) ); ?>" class="text-gray-500 hover:text-brandGreen no-underline font-medium block text-right">
                                    <span class="text-[10px] text-gray-400 block font-normal uppercase tracking-wider"><?php esc_html_e( 'Next Article', 'xmushroom' ); ?></span>
                                    <?php echo esc_html( get_the_title( $next_post->ID ) ); ?>
                                </a>
                            <?php endif; ?>
                        </div>
                    </div>

                    <!-- Comments block -->
                    <?php
                    if ( comments_open() || get_comments_number() ) :
                        ?>
                        <div class="pt-8 border-t border-brandBorder">
                            <?php comments_template(); ?>
                        </div>
                        <?php
                    endif;
                    ?>
                </article>
                <?php
            endwhile;
        endif;
        ?>

    </div>
</div>

<?php get_footer(); ?>
