# Unit Converter

A simple frontend unit converter that converts between metric and imperial values for length, volume, and mass.

## Features

- Convert meters to feet and feet to meters
- Convert liters to gallons and gallons to liters
- Convert kilograms to pounds and pounds to kilograms
- Clean two-section interface built with HTML, CSS, and JavaScript

## Built With

- HTML
- CSS
- JavaScript

## Project Structure

    .
    ├── file.html
    ├── hello.js
    ├── style.css
    └── README.md

## How To Run

1. Open the project folder.
2. Open `file.html` in your browser.
3. Enter a number in the input field.
4. Click the `Convert` button to see the conversion results.

## How It Works

The app listens for a click on the convert button, reads the value entered by the user, and updates three result sections:

- Length: meters <-> feet
- Volume: liters <-> gallons
- Mass: kilograms <-> pounds

## Notes

- The interface is currently designed as a static browser app with no build step or external dependencies.
- The main HTML entry file is named `file.html`.
- Styling is handled in `style.css`, and conversion logic is handled in `hello.js`.
