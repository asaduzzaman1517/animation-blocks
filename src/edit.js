import { __ } from "@wordpress/i18n";
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	AlignmentToolbar,
} from "@wordpress/block-editor";
import { PanelBody, SelectControl, TextControl, ColorPalette } from "@wordpress/components";
import { useState, useEffect, useRef } from "@wordpress/element";
import "./editor.scss";

const ANIMATION_OPTIONS = [
	{ label: __("Typewriter", "animation-blocks"), value: "typewriter" },
	{ label: __("Fade In", "animation-blocks"), value: "fade-in" },
	{ label: __("Slide Up", "animation-blocks"), value: "slide-up" },
	{ label: __("Bounce", "animation-blocks"), value: "bounce" },
	{ label: __("Glow Pulse", "animation-blocks"), value: "glow-pulse" },
	{ label: __("Wave", "animation-blocks"), value: "wave" },
];

const SPEED_OPTIONS = [
	{ label: __("Slow", "animation-blocks"), value: "slow" },
	{ label: __("Normal", "animation-blocks"), value: "normal" },
	{ label: __("Fast", "animation-blocks"), value: "fast" },
];

const TAG_OPTIONS = [
	{ label: "H1", value: "h1" },
	{ label: "H2", value: "h2" },
	{ label: "H3", value: "h3" },
	{ label: "H4", value: "h4" },
	{ label: "H5", value: "h5" },
	{ label: "H6", value: "h6" },
	{ label: "Paragraph", value: "p" },
	{ label: "Span", value: "span" },
];

const COLORS = [
	{ name: "Black", color: "#000000" },
	{ name: "White", color: "#ffffff" },
	{ name: "Blue", color: "#2563eb" },
	{ name: "Purple", color: "#7c3aed" },
	{ name: "Pink", color: "#ec4899" },
	{ name: "Red", color: "#ef4444" },
	{ name: "Orange", color: "#f97316" },
	{ name: "Green", color: "#22c55e" },
	{ name: "Teal", color: "#14b8a6" },
	{ name: "Gray", color: "#6b7280" },
];

export default function Edit({ attributes, setAttributes }) {
	const { text, animationStyle, speed, tag, textAlign, textColor, backgroundColor } = attributes;

	const [animKey, setAnimKey] = useState(0);
	const prevStyle = useRef(animationStyle);
	const prevSpeed = useRef(speed);

	useEffect(() => {
		if (prevStyle.current !== animationStyle || prevSpeed.current !== speed) {
			setAnimKey((k) => k + 1);
			prevStyle.current = animationStyle;
			prevSpeed.current = speed;
		}
	}, [animationStyle, speed]);

	const TagName = tag || "h2";

	const wrapperStyle = {};
	if (backgroundColor) {
		wrapperStyle.backgroundColor = backgroundColor;
	}

	const textStyle = {
		textAlign: textAlign || "center",
	};
	if (textColor) {
		textStyle.color = textColor;
	}

	const blockProps = useBlockProps({
		style: wrapperStyle,
	});

	const animClass = `tta-animation tta-animation--${animationStyle} tta-speed--${speed}`;

	const renderCharacters = () => {
		if (animationStyle === "wave" || animationStyle === "typewriter") {
			return text.split("").map((char, i) => (
				<span
					key={`${animKey}-${i}`}
					className="tta-char"
					style={{ animationDelay: `${i * 0.05}s` }}
				>
					{char === " " ? "\u00A0" : char}
				</span>
			));
		}
		return text;
	};

	return (
		<>
			<BlockControls>
				<AlignmentToolbar value={textAlign} onChange={(val) => setAttributes({ textAlign: val })} />
			</BlockControls>
			<InspectorControls>
				<PanelBody title={__("Animation Settings", "animation-blocks")} initialOpen={true}>
					<SelectControl
						label={__("Animation Style", "animation-blocks")}
						value={animationStyle}
						options={ANIMATION_OPTIONS}
						onChange={(val) => setAttributes({ animationStyle: val })}
					/>
					<SelectControl
						label={__("Speed", "animation-blocks")}
						value={speed}
						options={SPEED_OPTIONS}
						onChange={(val) => setAttributes({ speed: val })}
					/>
					<SelectControl
						label={__("HTML Tag", "animation-blocks")}
						value={tag}
						options={TAG_OPTIONS}
						onChange={(val) => setAttributes({ tag: val })}
					/>
				</PanelBody>
				<PanelBody title={__("Text Settings", "animation-blocks")} initialOpen={false}>
					<TextControl
						label={__("Text", "animation-blocks")}
						value={text}
						onChange={(val) => setAttributes({ text: val })}
					/>
				</PanelBody>
				<PanelBody title={__("Colors", "animation-blocks")} initialOpen={false}>
					<p>{__("Text Color", "animation-blocks")}</p>
					<ColorPalette
						colors={COLORS}
						value={textColor}
						onChange={(val) => setAttributes({ textColor: val || "" })}
					/>
					<p>{__("Background Color", "animation-blocks")}</p>
					<ColorPalette
						colors={COLORS}
						value={backgroundColor}
						onChange={(val) => setAttributes({ backgroundColor: val || "" })}
					/>
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				<TagName key={animKey} className={animClass} style={textStyle}>
					{renderCharacters()}
				</TagName>
			</div>
		</>
	);
}
