// Hi, I want you to write DSL for my project Testing. Under the hood, it should be using Vitest + React Testing Library. I want to start with DSL for one part of the UI - Pricing Panel, which has two buttons with area-labels, Buy and Sell, and content of these is some pricing number. So imagine there will be some parent DSL like AppDSl and PricingPanelDSL should be children of this app DSl so I can access it like "app.pricingPanel...other_stuff"

// What are the requirements
// 1; Be able to click buttons like await app.pricingPanel.buyButton.click()
// 2. Be able to assert buttons in this way app.pricingPanel.buyButton.expect({ text: "1.242", selected: true }) (selected means button have 'selected className').

// I want everything to be into PricingPanel DSL. I don't want you to make separate small DSls for buttons, like ButtonDSl.

// Generally, please write this DSL in the typescript classes so later inside AppDSl I can do like pricingPanel = new PricingPanelDSL(). And this PricingPanelDSL won't accept any parameters from outisde, so you should use clear React Testing Library and Vitest functionality to access elements, assuming app will be rendered. Please use awaits and waitFor where possible, because we can't assume that when you call this DSL, component will be already available on the screen (because AppDsl doing some initialisations, etc, before UI gets rendered).