import { DeepPartial, Slider } from '../core/index.js';

type ThumbnailsOptions = {
    mainSlider: Slider;
};
declare function ThumbnailPlugin(args: DeepPartial<ThumbnailsOptions>): (slider: Slider) => void;

export { ThumbnailPlugin as default };
export type { ThumbnailsOptions };
