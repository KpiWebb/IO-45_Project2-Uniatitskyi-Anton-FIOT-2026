{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  name = "react_course";
  buildInputs = [
    pkgs.nodejs_22
    pkgs.pnpm
  ];
}