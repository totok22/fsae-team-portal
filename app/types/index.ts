// Global type definitions

export interface Slide {
  image: string
  alt: string
}

export interface Car {
  year: string
  model: string
  image: string
  specs: CarSpecs
  features: string[]
}

export type CarSpecs = Record<string, string | number>
export type ImageUrls = Record<string, string>
