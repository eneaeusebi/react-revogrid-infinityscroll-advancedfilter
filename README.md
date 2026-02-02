# Revogrid - infinity scroll + AdvancedFilter

## Quick start
requirements: access to @revolist:registry=https://npm.rv-grid.com

```sh
npm install
npm run start
```

## to reproduce
use:
AdvanceFilterPlugin
InfinityScrollPlugin

select an author from the author dropdown filter

## issues
InfinityScroll works as expected as AdvanceFilterPlugin first rendering. 

https://pro.rv-grid.com/guides/infinity-scroll#configuration-options
``total`` is optional

but if not declared, when you select a filter author value, ``beforefilterapply`` ( then ``viewsportcroll``) event loops loading data continuosly.

### consequences
loops reloading last two pages


