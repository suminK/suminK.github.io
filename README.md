# Sumin Kang

Source for [my academic homepage](https://sumink.github.io/) at Korea Aerospace University. The site is built with Jekyll and published by GitHub Pages from the `master` branch.

## Updating the site

- Edit the [profile](_pages/about.md), [research](_pages/publications.md), and [teaching and service](_pages/teaching-service.md) pages in `_pages/`.
- Contact details live in `_config.yml`. The menu is in `_data/navigation.yml`, and the profile and tool links are in `_layouts/faculty.html`.
- The page footer shows the site build date in Seoul time.

## Local preview

With the Ruby version in `.ruby-version` and Bundler installed, run these commands from the repository root.

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --config _config.yml,_config.dev.yml
```

Open [localhost:4000](http://localhost:4000/).

## Credits

The original site was adapted from [Academic Pages](https://github.com/academicpages/academicpages.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes). The original [MIT license](LICENSE) is retained.

The two bundled [Font Awesome Free](https://fontawesome.com/license/free) webfonts are distributed under the SIL Open Font License 1.1.

The ScaledCutNBD formulas use [Latin Modern Math 1.959](https://ctan.org/pkg/lm-math) by B. Jackowski, P. Strzelczyk and P. Pianowski. Recourse LM Math is a renamed WOFF2 subset for this example, distributed under the [GUST Font License](assets/fonts/GUST-FONT-LICENSE.txt).
