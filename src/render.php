<?php

/**
 * Render callback for the Telex Text Animator block.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Block default content.
 * @param WP_Block $block      Block instance.
 */

$text             = isset($attributes['text']) ? $attributes['text'] : __('Animated Text', 'animation-blocks');
$animation_style  = isset($attributes['animationStyle']) ? $attributes['animationStyle'] : 'typewriter';
$speed            = isset($attributes['speed']) ? $attributes['speed'] : 'normal';
$tag              = isset($attributes['tag']) ? $attributes['tag'] : 'h2';
$text_align       = isset($attributes['textAlign']) ? $attributes['textAlign'] : 'center';
$text_color       = isset($attributes['textColor']) ? $attributes['textColor'] : '';
$background_color = isset($attributes['backgroundColor']) ? $attributes['backgroundColor'] : '';

$allowed_tags = array('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span');
if (! in_array($tag, $allowed_tags, true)) {
   $tag = 'h2';
}

$wrapper_styles = '';
if ($background_color) {
   $wrapper_styles .= 'background-color:' . esc_attr($background_color) . ';';
}

$inner_styles = 'text-align:' . esc_attr($text_align) . ';';
if ($text_color) {
   $inner_styles .= 'color:' . esc_attr($text_color) . ';';
}

$anim_class = 'tta-animation tta-animation--' . esc_attr($animation_style) . ' tta-speed--' . esc_attr($speed);

$wrapper_attrs = get_block_wrapper_attributes(
   array(
      'style' => $wrapper_styles,
   )
);

$inner_html = '';

if ('typewriter' === $animation_style || 'wave' === $animation_style) {
   $chars = preg_split('//u', $text, -1, PREG_SPLIT_NO_EMPTY);
   $index = 0;
   foreach ($chars as $char) {
      $delay      = $index * 0.05;
      $display    = ' ' === $char ? '&nbsp;' : esc_html($char);
      $inner_html .= '<span class="tta-char" style="animation-delay:' . esc_attr($delay) . 's">' . $display . '</span>';
      $index++;
   }
} else {
   $inner_html = esc_html($text);
}

printf(
   '<div %1$s><%2$s class="%3$s" style="%4$s">%5$s</%2$s></div>',
   $wrapper_attrs,
   esc_attr($tag),
   esc_attr($anim_class),
   esc_attr($inner_styles),
   $inner_html
);
