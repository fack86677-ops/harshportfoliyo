declare module 'threejs-components/build/cursors/tubes1.min.js' {
  export interface TubesCursorOptions {
    bloom?:
      | {
          threshold?: number;
          strength?: number;
          radius?: number;
        }
      | false;
    sleepRadiusX?: number;
    sleepRadiusY?: number;
    sleepTimeScale1?: number;
    sleepTimeScale2?: number;
    tubes?: {
      count?: number;
      colors?: string[];
      minRadius?: number;
      maxRadius?: number;
      minTubularSegments?: number;
      maxTubularSegments?: number;
      material?: {
        metalness?: number;
        roughness?: number;
      };
      lights?: {
        intensity?: number;
        colors?: string[];
      };
      lerp?: number;
      noise?: number;
    };
  }

  export interface TubesCursorInstance {
    tubes: {
      setColors: (colors: string[]) => void;
      setLightsColors: (colors: string[]) => void;
      setLightsIntensity: (intensity: number) => void;
    };
    three: {
      resize: () => void;
      dispose: () => void;
    };
    dispose: () => void;
  }

  export default function TubesCursor(
    canvas: HTMLCanvasElement,
    options?: TubesCursorOptions,
  ): TubesCursorInstance;
}
