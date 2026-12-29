// What TypeScript knows about the things this kit adds.
self.KIT_TYPES = `
interface Console { log(...things: unknown[]): void; info(...things: unknown[]): void; warn(...things: unknown[]): void; error(...things: unknown[]): void; debug(...things: unknown[]): void; table(...things: unknown[]): void; clear(): void; }
declare var console: Console;
declare function prompt(message?: string): string;
declare function setTimeout(job: (...args: any[]) => void, ms?: number, ...args: any[]): number;
declare function setInterval(job: (...args: any[]) => void, ms?: number, ...args: any[]): number;
declare function clearTimeout(id: number | undefined): void;
declare function clearInterval(id: number | undefined): void;
type Colour = "red" | "blue" | "green" | "none";
interface Robot {
  forward(squares?: number): void; back(squares?: number): void; left(): void; right(): void;
  distance(): number; colour(): Colour; color(): Colour; atGoal(): boolean; onBolt(): boolean; pickUp(): void; say(...words: unknown[]): void;
}
declare var robot: Robot;
declare class Turtle {
  constructor();
  forward(distance: number): void; back(distance: number): void; left(angle: number): void; right(angle: number): void;
  goTo(x: number, y: number): void; setHeading(angle: number): void; home(): void; circle(radius: number): void;
  dot(size?: number, colour?: string): void; stamp(): void; write(text: unknown, size?: number): void;
  penUp(): void; penDown(): void; penSize(size: number): void; color(pen: string, fill?: string): void; colour(pen: string, fill?: string): void;
  beginFill(): void; endFill(): void; hide(): void; show(): void; background(colour: string): void;
  readonly x: number; readonly y: number; readonly heading: number;
}
`;
