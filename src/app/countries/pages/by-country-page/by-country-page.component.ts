import { Component } from '@angular/core';
import { CountriesService } from '../../services/countries.service';
import { Country } from '../../interfaces/country';

@Component({
  selector: 'app-by-country-page',
  templateUrl: './by-country-page.component.html',
  styles: ``,
})
export class ByCountryPageComponent {
  countries: Country[] = [];

  constructor(private countriesService: CountriesService) {}

  searchByCountry(value: string) {
    this.countriesService.searchCapital(value).subscribe((res) => {
      console.log('Respuesta: ', res);
      this.countries = res;
    });
  }
}
