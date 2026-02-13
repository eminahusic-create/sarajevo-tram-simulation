# Sarajevo Tram Simulation – First Iteration Documentation

## Introduction

The Sarajevo tramway network forms the spine of the capital city’s public
transport system, stretching from Baščaršija in the east to Ilidža in
the west.  An ongoing expansion will extend the network further south
to Hrasnica, creating a new branch that adds eleven stops and roughly
6½ km of double‑track infrastructure【511779560696206†L83-L86】.  This
project sets out to model and optimise the operation of the existing
lines and the future Hrasnica branch by building a discrete‑event
simulation in plain HTML and JavaScript (no frameworks).  The goal of
the first iteration is modest but functional: reproduce the existing
network topology, allow the user to configure service levels and
passenger demand, visualise tram movements in real time and provide
basic energy and emissions calculations.

The simulation is designed as a learning and planning tool.  By
allowing users to adjust frequencies, passenger flows and dwell times,
the model can answer operational questions such as:

* **What is the effect of adding or removing a tram on a line?**  Can
  peak headways be reduced without causing large gaps in service?
* **Where and when do overcrowding and delays occur?**  Demand is
  entered for each station in 15‑minute intervals.  Peaks at school and
  work start times can lead to missed passengers or extended dwell
  times.
* **How much energy does the fleet consume and what is the estimated
  CO₂ saving compared with cars?**  Electric trams typically consume
  about 2 kWh per kilometre; cars emit roughly 0.12 kg of CO₂ per
  passenger‑kilometre.  These figures are used to estimate the
  environmental benefits of shifting passengers from road to rail.

## Data sources and assumptions

### Network topology

The stop sequence for lines 1–6 is based on the existing Sarajevo
network.  For line 3, the route from Ilidža to Baščaršija has twenty‑two
named stops, including Kasindolska, Energoinvest, Stup, Alipašino Polje
and Otoka【822903893015898†L201-L207】.  Weekday service typically
operates every four minutes during the day, with longer headways at
night【822903893015898†L148-L159】.  The planned Hrasnica extension will
add eleven new stops south of Ilidža and increase the overall route
length to approximately 13 km【511779560696206†L83-L86】.  As detailed
station names were not available at the time of writing, the initial
model inserts three placeholder stops — *Hrasnica Terminal*,
*Hrasnica 2* and *Hrasnica 1* — before Ilidža.

### Passenger demand

Demand is specified per station and per 15‑minute interval (96 periods
per day).  The simulation initialises demand using a synthetic
distribution that peaks before schools and offices open (07:00–09:00) and
again in the late afternoon (15:00–17:00).  Each station’s demand can be
edited via the **Setup** tab.  Boarding passengers choose a random
destination further along the route; alighting and dwell times scale
with the number of passengers boarding and alighting.

### Operating assumptions

* **Headway and fleet size:**  Headways are configured per line.
  The default values reflect typical Sarajevo services: e.g. line 3
  runs every four minutes on weekdays【822903893015898†L148-L159】.
  The number of active trams can be adjusted; trams cycle through a
  24‑hour departure pattern.
* **Travel and dwell times:**  Each inter‑station segment is assumed to
  take two minutes at a constant speed, while dwell time is a base of
  30 seconds plus increments for boarding and alighting passengers.
  To reflect operational practice, certain stops act as informal
  rest points.  When there are no waiting passengers at **Nedžarići**, **Čengić Vila** or **Željeznička stanica**, trams may take an extended
  break (default ten minutes).  These rests allow drivers to recover
  and can help absorb timetable slack without blocking the main line.
* **Capacity:**  New Stadler Tango NF3 trams on the Hrasnica line
  accommodate about 180 passengers, while older K2 units are limited to
  150.  The model caps boarding when capacity is reached.
* **Energy and emissions:**  Energy consumption is set to 2 kWh per
  kilometre for new trams and savings are calculated using a car
  emission factor of 0.12 kg CO₂ per passenger‑km.  Electricity is
  assumed to emit 0.02 kg CO₂ per kWh.

## User interface and workflow

### Setup tab

The **Setup** tab is the control centre for defining your scenario.  It
contains four main sections:

1. **Tram lines:**  A table lists each line with editable fields for
   the number of trams and headway (minutes between departures).  The
   network definition is stored in the file `script.js` and can be
   extended by adding new objects to the `lines` array.

2. **Service hours and day type:**  A small form lets you specify the
   start and end of daily operations (e.g. 05:00–24:00 by default)
   along with a day type (weekday or weekend).  All lines share the
   same operating hours.  Changing the day type regenerates the
   synthetic demand profile with different peak times; weekend demand
   peaks later in the morning and has lower overall ridership than a
   weekday.

3. **Passenger demand:**  A drop‑down menu lets you select a station
   on line 8.  A table then displays 24 rows (hours) and four columns
   (15‑minute intervals).  Every cell contains a numeric input for the
   number of passengers boarding at that time.  Changes update the
   underlying demand array in real time.

4. **Export/Import:**  Buttons allow you to export the entire setup
   (lines and demand) as a JSON file or import a saved configuration.

Finally, the **Day Patterns** tab (currently a placeholder) is
accessible from the navigation bar.  This tab is reserved for future
enhancements that will allow users to customise demand patterns for
individual days of the week and compare simulation results across
weekdays and weekends.

### Simulation tab

Switching to the **Simulation** tab shows a real‑time animation of
trams moving along the geographic tram map.  The background is the
official Sarajevo tram diagram (the file `R.png` included with the
project).  Each station on the Hrasnica–Baščaršija line is plotted
according to its approximate position on this map, and the route is
drawn as a polyline.  In this iteration the coordinates were fine‑tuned
using manual sampling of the official diagram so that the simulated
track follows the red alignment closely: the Hrasnica branch runs
horizontally, then bends north‑west to Ilidža, swings back east along
the city’s main corridor and finally climbs north into the old town.
This “zig‑zag” shape is now clearly visible in the animation as the
blue path sits directly atop the red route.  Trams are drawn as coloured discs that travel
from station to station; their size and vibrant colours (e.g. red,
green and yellow) ensure they stand out clearly against the map.  The
current passenger load (onboard vs capacity) appears above each tram.
Stations are marked with small dots and every third station is labelled
to avoid clutter.

Controls include:

* **Start/Pause:**  Begins or halts the simulation.  When started,
  trams depart according to the headway schedule and loop back to the
  beginning of the route after finishing a run.
* **Speed:**  Adjusts the simulation speed (1×, 5×, 10×, 30× or 60×).

Below the canvas, two panels summarise results:

1. **Live statistics:**  This panel updates every frame with the
   current simulated time, the cumulative number of passengers served and
   missed, the average occupancy across all active trams, the total
   energy consumed and the estimated CO₂ saved relative to cars.  Time
   wraps around at midnight, so multi‑day simulations can be run
   continuously.

2. **Progress bar:**  A non‑interactive progress bar beneath the
   canvas displays the current simulated time as a fraction of the
   operating period.  A label next to the slider shows the exact
   HH:MM:SS value.  This visual timeline lets you see how far through
   the day the simulation has progressed without needing to read the
   numeric clock alone.

3. **Results table:**  At the end of a simulation (when the end hour
   is reached) or on demand, a detailed results table becomes
   available via the **Show/Hide Results** button.  This table lists
   every station with the number of passengers served and missed, plus
   an *empty arrivals* column.  Whenever a tram arrives at a stop and
   no passengers are waiting to board, the arrival time is recorded.
   Empty arrivals can indicate periods when headways could potentially
   be extended or vehicles temporarily removed from service to save
   energy.  The table aggregates these times and displays up to five
   examples per station, followed by the total count.

4. **Schedule table:**  A second toggle labelled **Show/Hide Schedule**
   reveals a static schedule table for the current configuration.
   This table lists each tram and its first departure time from the
   origin (Hrasnica Terminal), the estimated arrival time at the
   terminal (Baščaršija) and the time when the vehicle is expected
   back at Hrasnica.  Travel time is computed from the number of
   segments and a base dwell of 30 seconds per stop, yielding a
   symmetrical journey of roughly 63 minutes for the Hrasnica–
   Baščaršija route.  While the live animation may deviate from this
   estimate due to boarding delays, the schedule provides a quick
   overview of how vehicles are staggered according to headway.

The simulation engine follows a discrete‑event approach.  When a tram
reaches a stop it unloads passengers whose destination matches that
stop, boards new passengers from the demand array (subject to
capacity), calculates a dwell time based on the number of passengers
alighting and boarding, then proceeds to the next segment at a fixed
speed.  Energy consumption and emissions savings accumulate while the
tram is moving; dwell periods do not consume energy.  Passengers
boarding during peak periods may experience capacity limitations,
revealing where additional vehicles or shorter headways could be
beneficial.

## Extending the model

This first iteration lays the groundwork for a more comprehensive tram
planning tool.  Future enhancements could include:

* **Stop‑level modelling for lines 1–6:**  The current simulation only
  animates line 8 (Hrasnica–Baščaršija).  Extending the passenger
  demand input and simulation loop to all lines would allow complete
  network analysis.
* **Dynamic headways:**  Instead of fixed intervals, headways could
  vary by time of day (e.g. four minutes during peak and ten minutes
  during off‑peak).  The WikiRoutes timetable for line 3 indicates a
  transition from four‑minute headways during the day to 30‑minute
  service overnight【822903893015898†L148-L159】.
* **Traffic interference:**  Real‑world tram operations share road
  space with cars, pedestrians and traffic lights.  Incorporating
  random delays due to congestion, accidents or signal timing would
  provide more realistic variability.
* **Validated demand:**  Actual boarding and alighting counts per stop
  could be derived from surveys or smart‑card data rather than random
  distributions.  Demographic trends, school calendars and major event
  schedules could all influence demand patterns.
* **Energy optimisation:**  The model currently uses a fixed energy
  consumption per kilometre.  Incorporating speed profiles, regenerative
  braking and acceleration curves could enable more accurate energy and
  emissions estimates.  This would support questions about timetable
  adjustments that minimise power peaks and maximise use of renewable
  electricity.

## Using the application

The simulation is entirely client‑side and runs in any modern web
browser.  To use it:

1. Open `index.html` in your browser.  The **Setup** tab appears by
   default.
2. Adjust the number of trams and headway for each line.  For the
   Hrasnica extension (line 8) the default is three trams and a
   six‑minute headway.
3. Select a station from the drop‑down and edit the demand profile as
   needed.  The values represent the number of passengers who will
   board at that station during each 15‑minute interval.  A synthetic
   peak distribution is provided as a starting point.
4. (Optional) Save your configuration using **Export Setup**.  This
   produces a JSON file that can be loaded back later via **Import
   Setup**.
5. Click the **Simulation** tab, choose a speed and press **Start** to
   run the model.  The trams will depart and loop according to the
   configured headway.  You can pause and resume at any time.

## Conclusion

This first iteration delivers a functional proof‑of‑concept for
modelling Sarajevo’s tram operations and the planned Hrasnica
extension.  Users can explore how service levels and passenger demand
interact, visualise tram movements along a simplified track and obtain
preliminary energy and emissions estimates.  As data becomes
available — particularly detailed station names and passenger counts
for the new Hrasnica line — the model can be refined to support
planning decisions.  Even in its current form the simulator
demonstrates the potential benefits of investing in modern, high‑capacity
electric trams to reduce road congestion and improve air quality in
Sarajevo.

---

### Appendix: Network diagram

The following map illustrates the existing Sarajevo tram network in
2024.  Lines 1–6 share a common spine between Baščaršija and Ilidža,
while the Hrasnica branch (under construction) diverges southwards
from Ilidža.  This graphic is reproduced here for educational use.

![Sarajevo tram network]({{file:R.png}})