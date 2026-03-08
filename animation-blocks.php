<?php

/**
 * Plugin Name:       Animation Blocks
 * Description:       A text animation block with multiple animation styles including typewriter, fade-in, slide-up, bounce, glow pulse, and wave.
 * Version:           1.0.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            Pixellyo
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       animation-blocks
 *
 * @package TelexTextAnimator
 */

if (! defined('ABSPATH')) {
   exit; // Exit if accessed directly.
}
/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */
if (! function_exists('pixellyo_text_animator_block_init')) {
   function pixellyo_text_animator_block_init()
   {
      register_block_type(__DIR__ . '/build/');
   }
}
add_action('init', 'pixellyo_text_animator_block_init');
