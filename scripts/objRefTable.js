const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Audio,
		C3.Plugins.Keyboard,
		C3.Plugins.TiledBg,
		C3.Plugins.Spritefont2,
		C3.Behaviors.Tween
	];
};
self.C3_JsPropNameTable = [
	{Key: 0},
	{Audio: 0},
	{Waveform: 0},
	{Keyboard: 0},
	{SliderRelease: 0},
	{SliderRailAttack: 0},
	{Tween: 0},
	{Text: 0},
	{Background: 0},
	{SliderAttack: 0},
	{SliderGain: 0},
	{pointerObjectUID: 0},
	{OctaveMinus: 0},
	{OctavePlus: 0},
	{pointerId: 0},
	{Pointer: 0},
	{SliderRailRelease: 0},
	{SliderRailGain: 0},
	{TextOct: 0},
	{TextTuto: 0},
	{Fader: 0},
	{PointerDeleter: 0}
];

self.InstanceType = {
	Key: class extends self.ISpriteInstance {},
	Audio: class extends self.IInstance {},
	Waveform: class extends self.ISpriteInstance {},
	Keyboard: class extends self.IInstance {},
	SliderRelease: class extends self.ISpriteInstance {},
	SliderRailAttack: class extends self.ITiledBackgroundInstance {},
	Text: class extends self.ISpriteFontInstance {},
	Background: class extends self.ITiledBackgroundInstance {},
	SliderAttack: class extends self.ISpriteInstance {},
	SliderGain: class extends self.ISpriteInstance {},
	OctaveMinus: class extends self.ISpriteInstance {},
	OctavePlus: class extends self.ISpriteInstance {},
	Pointer: class extends self.ISpriteInstance {},
	SliderRailRelease: class extends self.ITiledBackgroundInstance {},
	SliderRailGain: class extends self.ITiledBackgroundInstance {},
	TextOct: class extends self.ISpriteFontInstance {},
	TextTuto: class extends self.ISpriteFontInstance {},
	Fader: class extends self.ITiledBackgroundInstance {},
	PointerDeleter: class extends self.ISpriteInstance {}
}