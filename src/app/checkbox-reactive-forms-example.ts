import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

/** @title Checkboxes with reactive forms */
@Component({
  selector: 'checkbox-reactive-forms-example',
  templateUrl: 'checkbox-reactive-forms-example.html',
  styleUrls: ['checkbox-reactive-forms-example.css'],
})
export class CheckboxReactiveFormsExample {
  toppingValues = ['pepperoni', 'extracheese', 'mushroom'];
  toppingValues2 = ['pepperoni2', 'extracheese2', 'mushroom2'];

  form: FormGroup = this._formBuilder.group({});

  constructor(private _formBuilder: FormBuilder) {
    this.form = this._formBuilder.group({
      toppings: this._formBuilder.group(
        this.constructOptions(this.toppingValues)
      ),
      toppings2: this._formBuilder.group(
        this.constructOptions(this.toppingValues2)
      ),
    });
  }

  private constructOptions(optionValues: string[]): any {
    let finalOptions: any = {};

    var optionsWithInitVal = optionValues.map((value) => {
      var option: any = {};
      option[value] = false;
      return option;
    });

    optionsWithInitVal.forEach(
      (optionVal: string) =>
        (finalOptions = Object.assign({}, finalOptions, optionVal))
    );

    return finalOptions;
  }
}
