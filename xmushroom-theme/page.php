<?php
/**
 * The template for displaying all pages
 *
 * This is the template that displays all pages by default.
 * Please note that this is the WordPress construct of pages
 * and that other 'pages' on your WordPress site may use a
 * different template.
 *
 * @package XMushroom
 * @since 1.0.0
 */

get_header(); ?>

<div class="w-full bg-brandBgLight py-12 md:py-18">
    <div class="w-full max-w-4xl mx-auto px-6 space-y-8">
        
        <?php
        if ( have_posts() ) :
            while ( have_posts() ) :
                the_post();
                ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class( 'space-y-6' ); ?>>
                    <!-- Page Header Title -->
                    <header class="border-b border-brandBorder pb-6 text-left">
                        <h1 class="text-3xl md:text-4xl font-serif font-semibold text-brandBrown tracking-tight m-0">
                            <?php the_title(); ?>
                        </h1>
                    </header>

                    <!-- Core Page Content markup -->
                    <div class="prose max-w-none text-xs text-gray-650 leading-relaxed text-left space-y-4">
                        <?php
                        the_content();

                        // Multi-page post link boundaries
                        wp_link_pages( array(
                            'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'xmushroom' ),
                            'after'  => '</div>',
                        ) );
                        ?>
                    </div>

                    <!-- Comments block integration -->
                    <?php
                    if ( comments_open() || get_comments_number() ) :
                        ?>
                        <div class="pt-8 border-t border-brandBorder mt-12">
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
