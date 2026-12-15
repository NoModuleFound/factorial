---
title: Productivity
url: https://wiki.factorio.com/Productivity
categories: English page, Main
---

Productivity is a percentage based modifier that can be applied to any assembling machine, mining drill, and lab type buildings. It causes the machine in question to output some percent more items or science relative to its inputs. A machine with 20% productivity will output 20% more items over time for the same inputs.

Some buildings have innate productivity bonuses. Technologies can give productivity bonuses to particular recipes or processes. For buildings and recipes which support them, productivity modules can also increase productivity.

## Functionality

The productivity bonuses from all applicable sources are first added together to get the overall productivity for that process. When a building or recipe provides productivity, a purple bar appears below the normal bar.

Productivity bar The purple bar represents the productivity bonus progress.

As the machine operates, the productivity bar increases at a rate relative to the crafting bar, scaled by the productivity percentage. If the productivity bonus is 20%, then the productivity bar fills up at a rate 20% that of the crafting bar. If the productivity bonus is 150%, then the bar will fill up one and a half times every time the crafting bar fills up.

When the productivity bar completely fills up, a new output is generated, in accord with whichever recipe or mining is currently being performed. If the recipe produces multiple outputs, the productivity output will be the same number of outputs. If quality modules are being used on the machine, the productivity output will be of the same quality as that of the output currently being crafted. That is, the random quality roll is made when the crafting starts, and the result is duplicated whenever the productivity bar completes.

This means that a machine with 50% productivity will produce 50% more items for the same input.

Represented as a simple formula:

AdditionalProductPerCycle=Productivity%100

### Catalysts

Some recipes consume some of the same items or fluids as they generate. These items are "catalysts" in that recipe. In those cases, productivity bonuses usually do not apply to the catalytic portion of the output, only to any net-gains of material.

For example, the kovarex enrichment process recipe is catalytic in both uranium-235 and uranium-238, consuming and producing both. However, it produces one more U-235 than was consumed, and it consumes two more U-238 than it produces. As such, when a productivity output is generated, no U-238 is generated and only 1 U-235 is generated.

However, this is not true of all catalytic recipes. The iron Space Age  and copper Space Age  bacteria cultivation recipes generate the full set of output products from a productivity output.

Additionally, some materials are treated by the game as catalytic even though they technically are different items. Fluoroketone (cold) Space Age  and fluoroketone (hot) Space Age  are different fluids, but the game treats them as two states of the same fluid. As such, recipes which generate hot fluoroketone from cold fluoroketone do not produce additional hot fluoroketone as productivity products.

### Recipe changes

The productivity bar on a building can sometimes be reset to zero. This happens when a recipe changes, whether by manual selection or via the circuit network. Depending on the productivity bonus in question, changing recipes frequently can lose productivity. If the bonus is a multiple of 100%, then changing recipes will not lose productivity, as recipe changes cannot interrupt a craft in progress (except when done manually).

Note that buildings like the furnace select their recipes based on the item given to them. The productivity bar resets if they change recipes due to a different item being inserted into them. The recycler Space Age  is functionally a furnace, so it is susceptible to this as well. Scrap recycling productivity can be impacted by this if the same recycler is used for scrap and other inputs.

### Lab productivity

When productivity is applied to labs (or biolabs Space Age ), the productivity bonus is directly calculated and applied each tick. There is no visual indicator that productivity is being applied to the lab, but it is factored into in the science generation rate in production statistics.

## Built-in productivity

Some buildings have a built-in productivity bonus regardless of modules and researched technologies:

- Biochamber Space Age

- Electromagnetic plant Space Age

- Foundry Space Age

## Technologies

Certain technologies will increase the productivity of various processes and recipes:

- Mining productivity: applies to all mining drill types, including the pumpjack.

- Steel plate productivity Space Age : applies to all non-recycler recipes that generate steel plate.

- Low density structure productivity Space Age : applies to all non-recycler recipes that generate low density structure.

- Scrap recycling productivity Space Age : applies to scrap recycling in a recycler, but not to hand-crafted scrap recycling.

- Processing unit productivity Space Age : applies to all non-recycler recipes that generate processing units.

- Plastic bar productivity Space Age : applies to all non-recycler recipes that generate plastic bars.

- Rocket fuel productivity Space Age : applies to all non-recycler recipes that generate rocket fuel.

- Asteroid productivity Space Age : applies to standard and advanced asteroid crushing recipes, but not to asteroid reprocessing recipes.

- Rocket part productivity Space Age : applies to producing rocket parts in a rocket silo.

- Research productivity Space Age : applies to all lab-type buildings

## Limits Space Age

All recipes have a maximum productivity of 300%. This was primarily done to prevent infinite resource exploits involving the recycler Space Age  and its 25% return of input items. This cap puts a hard limit on the effectiveness of most infinite productivity researches. These technologies can be researched past level 30, but they will have no practical effect.

Note that miners are not crafting machines that execute recipes, nor are labs. As such, mining productivity (research) and research productivity (research) Space Age  have no limit.

## See also

- Assembling machine

- Productivity modules

## Images
- images/gif_sheets/Productivity bar.jpg — Productivity bar [animation: contact sheet of frames]
