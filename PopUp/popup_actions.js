// Element declarations
// Buttons
let button_disemvowel;
let button_options;
// Copy output buttons
let button_copy_disemvoweled_text;
let button_copy_removed_vowels;
// Dropdown buttons
let button_change_letter_casing;
let link_open_letter_casing_dropdown;
// User input (text)
let input_user;
// Output textareas
let output_no_vowels;
let output_removed_vowels;
// Checkboxes
let checkbox_option_consider_vowel_y;
let checkbox_option_remove_spaces;
// Options
let consider_vowel_y = false;
let remove_spaces = false;
let resulting_letter_casing = {
  0: browser.i18n.getMessage("option_letter_casing_keep"),
  1: browser.i18n.getMessage("option_letter_casing_upper"),
  2: browser.i18n.getMessage("option_letter_casing_lower")
}
let chosen_letter_casing = 0;
// Letter casing dropdown
let dropdown_letter_casing;
// Letter casing options (inside dropdown_letter_casing dropdown)
let option_letter_casing_keep;
let option_letter_casing_upper;
let option_letter_casing_lower;



// Once the window loads, this function should run
window.onload = function() {

  // Reference each variable to their respective element
  button_disemvowel = document.getElementById("button-disemvowel");
  button_options = document.getElementById("button-options");
  input_user = document.getElementById("input-user");
  output_no_vowels = document.getElementById("output-no-vowels");
  output_removed_vowels = document.getElementById("output-removed-vowels");
  button_copy_output_disemvoweled_text = document.getElementById("button-copy-output-no-vowels");
  button_copy_output_removed_vowels = document.getElementById("button-copy-output-removed-vowels");
  button_change_letter_casing = document.getElementById("button-change-letter-casing");
  button_open_dropdown_letter_casing = document.getElementById("button-open-dropdown-letter-casing");
  checkbox_option_consider_vowel_y = document.getElementById("option-consider-vowel-y");
  checkbox_option_remove_spaces = document.getElementById("option-remove-spaces");
  dropdown_letter_casing = document.getElementById("dropdown-letter-casing");
  option_letter_casing_keep = document.getElementById("option-letter-casing-keep");
  option_letter_casing_upper = document.getElementById("option-letter-casing-upper");
  option_letter_casing_lower = document.getElementById("option-letter-casing-lower");


  // Add click listeners for buttons
  //button_disemvowel.addEventListener("click", disemvowel(input.value));
  button_disemvowel.addEventListener("click", function() {
    if (input_user.value.trim() != "") {
      document.getElementById("output-group").classList.remove("hidden");
      let output = disemvowel(input_user.value.trim());
      output_no_vowels.value = output.disemvoweled_string;
      output_removed_vowels.value = output.removed_vowels;
    }
  });
  button_copy_output_disemvoweled_text.addEventListener("click", function() {
    copyValueFromElement(output_no_vowels);
  });
  button_copy_output_removed_vowels.addEventListener("click", function() {
    copyValueFromElement(output_removed_vowels);
  });
  button_options.addEventListener("click", function() {
    toggleDropdown("dropdown-options");
  });
  button_open_dropdown_letter_casing.addEventListener("click", function() {
    toggleDropdown("dropdown-letter-casing");
  });
  checkbox_option_consider_vowel_y.addEventListener("change", function() {
    consider_vowel_y = checkbox_option_consider_vowel_y.checked;
  });
  checkbox_option_remove_spaces.addEventListener("change", function() {
    remove_spaces = checkbox_option_remove_spaces.checked;
  });
  option_letter_casing_keep.addEventListener("click", function() {
    selectLetterCasing(0);
  });
  option_letter_casing_upper.addEventListener("click", function() {
    selectLetterCasing(1);
  });
  option_letter_casing_lower.addEventListener("click", function() {
    selectLetterCasing(2);
  });


  option_letter_casing_keep.textContent = resulting_letter_casing[0];
  option_letter_casing_upper.textContent = resulting_letter_casing[1];
  option_letter_casing_lower.textContent = resulting_letter_casing[2];

  localise();
  selectLetterCasing(chosen_letter_casing);
}

function localise() {
  button_disemvowel.value = browser.i18n.getMessage("button_disemvowel");
  button_options.value = browser.i18n.getMessage("button_options");
  input_user.placeholder = browser.i18n.getMessage("input_user_placeholder");
  output_no_vowels.placeholder = browser.i18n.getMessage("output_no_vowels_placeholder");
  output_removed_vowels.placeholder = browser.i18n.getMessage("output_removed_vowels_placeholder");
  button_copy_output_disemvoweled_text.value = browser.i18n.getMessage("button_copy_output_disemvoweled_text");
  button_copy_output_removed_vowels.value = browser.i18n.getMessage("button_copy_output_removed_vowels");
  button_open_dropdown_letter_casing.value = browser.i18n.getMessage("button_change_letter_casing");
  checkbox_option_consider_vowel_y.value = browser.i18n.getMessage("checkbox_option_consider_vowel_y");
  checkbox_option_remove_spaces.value = browser.i18n.getMessage("checkbox_option_remove_spaces");
  option_letter_casing_keep.value = browser.i18n.getMessage("option_letter_casing_keep");
}

// Value can be either 0, 1 or 2
function selectLetterCasing(value) {
  if (value != 0 && value != 1 && value != 2) {
    console.log("Programmer is dumb; passed a value different than 0, 1 or 2 to the selectLetterCasing(value) function.");
    return;
  } else {
    chosen_letter_casing = value;
    button_open_dropdown_letter_casing.textContent = "Resulting letter casing: " + resulting_letter_casing[chosen_letter_casing];
    toggleDropdown(dropdown_letter_casing.id);
  }
}


function copyValueFromElement(element) {
  // In this function it is assumed the programmer isn't a dumbass, so he
  // passed an element with a value
  element.select();
  document.execCommand("copy");
}

function toggleDropdown(dropdownElementId) {
  // Like all other functions, here it's hoped that the programmer isn't dumb,
  // so he knows what "dropdownElement" element means, and doesn't pass an
  // element that is far from being related with a dropdown
  document.getElementById(dropdownElementId).classList.toggle("hidden");

  // If it's the options dropdown being toggled, toggle off it's children too
  // The IDs shouldn't be hardcoded, but as long as they work...

  if (dropdownElementId === "dropdown-options") {
    dropdown_letter_casing.classList.add("hidden");
  }
}


// "Normal" vowels without accents, as it wouldn't make sense to put this
// variable in anywhere else than here
const VOWELS = [
  'a', 'A', 'e', 'E', 'i', 'I', 'o', 'O', 'u', 'U'
].concat(VOWELS_ACCENTS_MAP);

const VOWELS_WITH_Y = [
  'y', 'Y'
].concat(VOWELS);


function disemvowel(string_to_disemvowel) {
  // In this function it is assumed the the programmer isn't a dumbass.
  // This means that it's expecting that a string will be passed as an argument, and not something else...

  // Object that will be returned containing the disemvoweled generated from the string_to_disemvowel argument and removed_vowels, containing the vowels removed from string_to_disemvowel.
  // Variable name? I don't have better names for a variable like this.
  let output_obj = {
    disemvoweled_string: "",
    removed_vowels: "",
  }
  // Instead of checking everytime in the for loop if Y should be considered a vowel,
  // check it one time before looping and store in a variable.
  let vowels_to_consider;
  if (consider_vowel_y) {
    vowels_to_consider = VOWELS_WITH_Y;
  } else {
    vowels_to_consider = VOWELS;
  }

  output_obj.disemvoweled_string = string_to_disemvowel;
  for (let i = 0; i < string_to_disemvowel.length; i++) {
    for (let j = 0; j < vowels_to_consider.length; j++) {
      let current_vowel = vowels_to_consider[j];
      if (string_to_disemvowel.charAt(i).includes(current_vowel)) {
        // Replace the vowels with a nullbyte
        // I am using nullbytes instead of just removing the vowel because like this the
        // string length won't change, so nothing messes up
        output_obj.disemvoweled_string = output_obj.disemvoweled_string.replace(output_obj.disemvoweled_string.charAt(i), "\0");
        output_obj.removed_vowels += string_to_disemvowel.charAt(i);
      }
    }
  }
  if (remove_spaces) {
    output_obj.disemvoweled_string = output_obj.disemvoweled_string.replace(/ /g, "");
  }
  if (chosen_letter_casing === 1) {
    output_obj.disemvoweled_string = output_obj.disemvoweled_string.toUpperCase();
  } else if (chosen_letter_casing === 2) {
    output_obj.disemvoweled_string = output_obj.disemvoweled_string.toLowerCase();
  }
  // Fix nullbyte problems and trim string
  output_obj.disemvoweled_string = output_obj.disemvoweled_string.replace(/\0/g, "").trim();
  return output_obj;
}
