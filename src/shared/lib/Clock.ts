/** Source of the current time; injected so that time-dependent rules are testable. */
export interface Clock {
  now(): Date;
}
