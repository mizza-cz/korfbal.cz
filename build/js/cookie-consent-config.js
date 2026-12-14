window.cookieConsentSettings = {
  current_lang: "cs",

  autoclear_cookies: true, // default: false

  theme_css: "css/cookie-consent.css",

  page_scripts: true, // default: false

  languages: {
    cs: {
      consent_modal: {
        title: "Tato webová stránka používá cookies",

        description:
          'Tyto webové stránky používají soubory cookies k poskytování služeb, personalizaci reklam a analýze návštěvnosti. Některé z nich jsou nezbytné pro správné fungování stránek, o použití ostatních však můžete rozhodnout sami. Více informací o používání souborů cookies naleznete níže. Můžete povolit všechny cookies, vybrat jednotlivé kategorie nebo všechny volitelné cookies odmítnout. Podrobnější informace naleznete na stránce Zásady používání souborů cookies. <button type="button" data-cc="c-settings" class="cc-link">Nastavení cookies</button>',

        primary_btn: {
          text: "Přijmout vše",
          role: "accept_all",
        },

        secondary_btn: {
          text: "Pouze nezbytné",
          role: "accept_necessary",
        },
      },

      settings_modal: {
        title: "Nastavení cookies",

        save_settings_btn: "Uložit moje volby",

        accept_all_btn: "Přijmout vše",

        reject_all_btn: "Odmítnout vše",

        close_btn_label: "Zavřít",

        cookie_table_headers: [
          { col1: "Název" },
          { col2: "Doména" },
          { col3: "Platnost" },
          { col4: "Popis" },
        ],

        blocks: [
          {
            title: "Používání cookies",

            description:
              "Tyto webové stránky používají soubory cookies k poskytování služeb, personalizaci reklam a analýze návštěvnosti. Některé z nich jsou nezbytné pro správné fungování stránek, o použití ostatních však můžete rozhodnout sami.",
          },

          {
            title: "Funkční cookies – vždy povoleny",

            description:
              "Tyto soubory cookies jsou nezbytné pro správné fungování stránek, a proto jsou vždy povoleny.",

            toggle: {
              value: "necessary",
              enabled: true,
              readonly: true,
            },
          },

          {
            title: "Statistické cookies",

            description:
              "Statistické cookies umožňují provozovatelům webových stránek sledovat jejich návštěvnost. Anonymně shromažďují a poskytují informace, které pomáhají zlepšovat obsah a fungování stránek.",

            toggle: {
              value: "analytics",
              enabled: false,
              readonly: false,
            },

            /*
            cookie_table: [
              {
                col1: "^_ga",
                col2: "google.com",
                col3: "2 roky",
                col4: "Popis...",
                is_regex: true,
              },
              {
                col1: "_gid",
                col2: "google.com",
                col3: "1 den",
                col4: "Popis...",
              },
            ],
            */
          },

          {
            title: "Marketingové cookies",

            description:
              "Marketingové cookies se používají ke sledování návštěvníků na webových stránkách. Jejich cílem je zobrazovat reklamu, která je relevantní a zajímavá pro jednotlivé uživatele, a tím hodnotnější pro provozovatele webových stránek a inzerenty třetích stran.",

            toggle: {
              value: "targeting",
              enabled: false,
              readonly: false,
            },
          },

          {
            title: "Sociální sítě",

            description:
              "Pokud udělíte souhlas s používáním cookies sociálních sítí, můžete se připojit ke svým sociálním sítím a jejich prostřednictvím sdílet obsah z našich webových stránek. Pokud tuto kategorii zakážete, obsah ze sociálních sítí, jako jsou Facebook, X, YouTube a další, se nebude zobrazovat.",

            toggle: {
              value: "social",
              enabled: false,
              readonly: false,
            },
          },
        ],
      },
    },
  },
};

window.addEventListener(
  "message",
  function (e) {
    if (e.data === "cc-settings") {
      document.querySelector('[data-cc="c-settings"]').click();
    }
  },
  false
);

document
  .querySelectorAll(
    '[data-src][data-cookiecategory="social"][data-placeholder]'
  )
  .forEach(function (el) {
    el.src = "/inc/cookie-consent-frame.html";
  });

document.querySelectorAll("[data-cookie-placeholder]").forEach(function (el) {
  el.addEventListener("click", function () {
    if (typeof el.dataset.cookiePlaceholder !== "undefined") {
      document.querySelector('[data-cc="c-settings"]').click();
    }
  });
});
