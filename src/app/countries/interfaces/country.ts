export interface Country {
  names: Names;
  codes: Codes;
  capitals: Capital[];
  flag: Flag;
  region: string;
  population: number;
  _match: Match[];
  _meta: MetaClass;
}

export interface Names {
  common: string;
}

export interface Codes {
  alpha_2: string;
}

export interface Capital {
  name: string;
  coordinates: Coordinates;
  attributes: Attributes;
}

export interface Flag {
  colors: {
    dominant: string;
    palette: [
      {
        hex: string;
        proportion: number;
      },
    ];
    prominent: string;
    swatches: {
      dark_muted: null;
      dark_vibrant: null;
      light_muted: string;
      light_vibrant: null;
      muted: string;
      vibrant: string;
    };
  };
  description: string;
  emoji: string;
  html_entity: string;
  unicode: string;
  url_png: string;
  url_svg: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Attributes {
  administrative: boolean;
  constitutional: boolean;
  executive: boolean;
  judicial: boolean;
  legislative: boolean;
  primary: boolean;
}

export interface Match {
  path: string;
  value: string;
}

export interface MetaClass {
  lastUpdatedTimestamp: number;
}
