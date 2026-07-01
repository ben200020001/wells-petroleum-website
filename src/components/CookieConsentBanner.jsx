import { useEffect, useState } from "react";
import { BarChart3, Check, Megaphone, Settings2, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  ALL_COOKIE_CATEGORIES,
  DEFAULT_COOKIE_CATEGORIES,
  getSavedConsent,
  saveCookieConsent,
  clearCookieConsent,
  applyCookieConsent,
} from "@/utils/cookieConsent";

const cookieCategories = [
  {
    key: "necessary",
    title: "Strictly necessary",
    description: "Required for security, routing, forms, and core site functionality.",
    icon: ShieldCheck,
    locked: true,
  },
  {
    key: "preferences",
    title: "Preferences",
    description: "Remembers display choices and small usability settings across visits.",
    icon: SlidersHorizontal,
  },
  {
    key: "analytics",
    title: "Analytics",
    description: "Helps us understand page performance and improve the visitor experience.",
    icon: BarChart3,
  },
  {
    key: "marketing",
    title: "Marketing",
    description: "Allows campaign measurement and relevant promotional content.",
    icon: Megaphone,
  },
];

export default function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasSavedConsent, setHasSavedConsent] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(DEFAULT_COOKIE_CATEGORIES);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shouldReset = params.get("resetCookies") === "1";

    if (shouldReset) {
      clearCookieConsent();
    }

    const savedConsent = getSavedConsent();
    const hasConsent = Boolean(savedConsent);
    setHasSavedConsent(hasConsent);
    setIsVisible(!hasConsent);
    setSelectedCategories(savedConsent?.categories || DEFAULT_COOKIE_CATEGORIES);

    if (savedConsent) {
      applyCookieConsent(savedConsent);
    }
  }, []);

  const saveConsent = (type, categories) => {
    saveCookieConsent(type, categories);
    setIsVisible(false);
    setHasSavedConsent(true);
    setShowAdvanced(false);
  };

  const openSettings = () => {
    const savedConsent = getSavedConsent();
    setSelectedCategories(savedConsent?.categories || DEFAULT_COOKIE_CATEGORIES);
    setShowAdvanced(true);
    setIsVisible(true);
  };

  const toggleCategory = (key) => {
    if (key === "necessary") return;

    setSelectedCategories((current) => ({
      ...current,
      [key]: !current[key],
      necessary: true,
    }));
  };

  const selectedOptionalCount = Object.entries(selectedCategories).filter(
    ([key, value]) => key !== "necessary" && value,
  ).length;

  return (
    <>
      {isVisible && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-700/35 px-4 py-6 backdrop-blur-[1px]">
          <div className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-border/80 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <p className="flex-1 text-center text-lg font-extrabold text-foreground">Manage my cookies</p>
              <div className="w-9">
                {hasSavedConsent && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsVisible(false);
                      setShowAdvanced(false);
                    }}
                    className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-red-500 transition-colors hover:bg-red-50"
                    aria-label="Close cookie settings"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            {!showAdvanced ? (
              <div className="overflow-y-auto px-6 py-8">
                <p className="text-sm font-semibold leading-6 text-foreground">
                  We invite you to choose your cookie settings for this site. You can enable or disable optional
                  cookies. Your settings only apply to this website and can be changed at any time using the Cookie
                  settings link.
                </p>

                <div className="mt-8 border-t border-border pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-extrabold text-foreground">Technical and functional cookies</p>
                      <p className="mt-3 text-sm font-semibold leading-6 text-muted-foreground">
                        These cookies are required for the website to function correctly. They include cookies for
                        improving security, enhancing the look and feel, and saving your consent choices.
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-extrabold text-foreground">Always</span>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 border-t border-border pt-5 sm:flex sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setShowAdvanced(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-bold transition-colors hover:bg-muted"
                  >
                    <Settings2 className="h-4 w-4" />
                    Customize
                  </button>
                  <div className="grid gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => saveConsent("necessary", DEFAULT_COOKIE_CATEGORIES)}
                      className="rounded-md border border-border px-4 py-2.5 text-sm font-bold transition-colors hover:bg-muted"
                    >
                      Reject optional
                    </button>
                    <button
                      type="button"
                      onClick={() => saveConsent("accepted", ALL_COOKIE_CATEGORIES)}
                      className="rounded-md bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
                    >
                      Accept all
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-y-auto px-6 py-6">
                <p className="mb-7 text-sm font-semibold leading-6 text-foreground">
                  We invite you to choose your cookie settings for this site. You can enable or disable cookies below.
                  Your settings can be changed at any time by returning to this panel.
                </p>

                <div className="space-y-6">
                  <div className="border-b border-border pb-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-extrabold text-foreground">Technical and functional cookies</p>
                        <p className="mt-3 text-sm font-semibold leading-6 text-muted-foreground">
                          These cookies are required for our website to function correctly. They are always enabled.
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-extrabold text-foreground">Always</span>
                    </div>
                  </div>

                  {cookieCategories.filter((category) => !category.locked).map((category) => {
                    const Icon = category.icon;
                    const isEnabled = Boolean(selectedCategories[category.key]);

                    return (
                      <div
                        key={category.key}
                        className="border-b border-border pb-6"
                      >
                        <div className="flex items-start justify-between gap-5">
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 text-sm font-extrabold text-foreground">
                              <Icon className="h-4 w-4 text-red-600" />
                              {category.title}
                            </p>
                            <p className="mt-3 text-sm font-semibold leading-6 text-muted-foreground">
                              {category.description}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <span className="hidden text-sm font-extrabold text-foreground sm:inline">
                              {isEnabled ? "Enabled" : "Disabled"}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCategory(category.key)}
                              className={`flex h-9 w-[68px] items-center rounded-full border-2 p-0.5 transition-colors ${
                                isEnabled ? "border-red-600 bg-red-600" : "border-red-500 bg-white"
                              }`}
                              aria-label={`${isEnabled ? "Disable" : "Enable"} ${category.title}`}
                              aria-pressed={isEnabled}
                            >
                              <span
                                className={`flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition-transform ${
                                  isEnabled ? "translate-x-8 text-red-600" : "translate-x-0 text-transparent"
                                }`}
                              >
                                <Check className="h-4 w-4" />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {selectedOptionalCount} optional categor{selectedOptionalCount === 1 ? "y" : "ies"} selected
                  </span>
                  <button
                    type="button"
                    onClick={() => saveConsent("custom", selectedCategories)}
                    className="w-fit text-left text-base font-extrabold text-red-600 transition-colors hover:text-red-700"
                  >
                    Save settings
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {hasSavedConsent && !isVisible && (
        <button
          type="button"
          onClick={openSettings}
          className="fixed bottom-4 left-4 z-[1090] inline-flex items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-foreground shadow-md transition-colors hover:bg-muted"
        >
          <Settings2 className="h-3.5 w-3.5" />
          Cookie settings
        </button>
      )}
    </>
  );
}
