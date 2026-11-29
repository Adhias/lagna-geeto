{
  inputs.nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";
  inputs.flake-utils.url = "github:numtide/flake-utils";

  outputs = { nixpkgs, flake-utils, ... }:
  flake-utils.lib.eachDefaultSystem (system:
    with nixpkgs.legacyPackages.${system};

    let
      devShells.default = mkShell {
        name = "astro";
        buildInputs = [ pkgs.nodejs ];
      };

    in {
      inherit devShells;
    }
  );
}
