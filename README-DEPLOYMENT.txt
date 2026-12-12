# WordPress.com deployment add-on for the Angular site

This package contains the two files to add to the ROOT of the existing Angular GitHub repository:

- `.github/workflows/wpcom.yml`
- `omdivyangfoundation.php`

## Before using

1. Keep the WordPress.com deployment destination as `/wp-content/plugins/omdivyangfoundation`.
2. Keep the deployment branch as `master`.
3. Keep deployment mode as **Advanced**.
4. Keep automated deployments OFF until the first manual deployment has been verified.
5. Confirm the repository has `package-lock.json` and the Angular project is named `divyang-care`.

## Add and push

Extract this ZIP into the root of the existing Angular repository, preserving the `.github/workflows/` folder. Commit and push the files to `master`.

The workflow runs `npm ci`, builds `dist/divyang-care/browser/`, and creates the WordPress.com artifact named `wpcom`.

## After the first deployment

1. In WordPress Admin, open Plugins > Installed Plugins.
2. Activate **Om Divyang Care Angular Website**.
3. Test `/`, `/about`, `/team`, `/contact`, and one `/services/...` URL.
4. If a route or asset returns 404, deactivate the plugin and inspect WordPress.com deployment logs before proceeding.

## Important limitations

- This plugin takes over public-facing WordPress URLs (except WordPress system paths) and serves the Angular SPA. It does not delete WordPress content or database records.
- Keep a current WordPress.com backup before activation.
- The Angular app's contact form is currently a mailto-style form according to the project README; it is not a server-side form processor.
- This is a deployment starter based on the uploaded Angular project structure. Test it on a staging site first if your WordPress.com plan provides staging.
