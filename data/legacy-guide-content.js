const heading = (text) => ({ type: "h2", text });
const paragraph = (text) => ({ type: "para", text });

const guides = {
  "udaipur-kumbhalgarh-itinerary-4-days": [
    heading("Day 1: Udaipur City Palace and Lake Pichola"),
    paragraph("Start in the old city at City Palace. Give the museum and courtyards most of the morning, then walk toward Jagdish Temple and the ghats. If you want a Lake Pichola boat ride, check where it departs and how the last ride lines up with sunset. Stay in Udaipur."),
    heading("Day 2: Gardens, hill views and an evening performance"),
    paragraph("Visit Saheliyon Ki Bari or spend a slower morning around Fateh Sagar. Make Bahubali Hills an optional outing if the weather is clear. Return to the old city for the folk performance at Bagore Ki Haveli if tickets are available."),
    heading("Day 3: Haldighati to Kumbhalgarh"),
    paragraph("Leave Udaipur after breakfast and take the Haldighati route if you want to stop at the museum and memorial. If you prefer more time at Kumbhalgarh, drive straight to your stay and allow time for the winding approach. Check whether the fort's evening show is running."),
    heading("Day 4: Kumbhalgarh Fort and return to Udaipur"),
    paragraph("Visit the fort early, when the stone paths are cooler. Leave enough time for the uphill walk and the return drive before your train or flight. Compare the self-planned route with [Humsafar's three-day Udaipur and Kumbhalgarh tour](/packages/udaipur-and-kumbhalgarh-tour-3-days-2-nights) if you want transport and stays arranged."),
  ],
  "bir-billing-barot-valley-itinerary-4-days": [
    heading("Day 1: Arrive in Bir"),
    paragraph("Check in near the Chougan landing area or the Tibetan Colony. Walk to the landing ground in the evening and use the first day to confirm your pilot, flight window and pickup point. Stay in Bir so you have room to move the flight if the wind changes."),
    heading("Day 2: Billing paragliding and Bir monasteries"),
    paragraph("Keep the morning flexible for the drive to Billing and the landing back in Bir. Ask a licensed operator about weather cancellations before you pay. Visit Chokling Monastery or Sherabling later in the day and follow posted visitor rules."),
    heading("Day 3: Bir to Barot via Ghatasni"),
    paragraph("Take the road through Ghatasni in daylight. A shared or private vehicle is useful if you are carrying camping gear. Spend the afternoon by the Uhl River and confirm local access before walking toward the Shanan Hydel area. Book an approved riverside campsite or a village stay."),
    heading("Day 4: Lapas Waterfall and departure"),
    paragraph("Make the waterfall a short morning outing if the trail is clear. If you plan to fish, check applicable local permits first. Leave time to reach your onward bus or taxi. The [Bir Barot Valley group tour](/packages/bir-barot-valley-group-tour) follows a shorter route that starts in Barot."),
  ],
  "yulla-kanda-trek-kinnaur-guide": [
    heading("Day 1: Reach Yulla Khas and stay in the village"),
    paragraph("Use Tapri as the approach to Yulla Khas. Check your last-mile transport with the homestay before leaving the main road. Meet your guide, arrange food and water for the walk, and spend the night in the village before going higher."),
    heading("Day 2: Yulla Khas to base camp"),
    paragraph("Start early and walk from the village through forest and open meadows toward the base camp your guide confirms. The route is roughly 12 km each way to the lake when measured from Yulla Khas. Distances to camp vary by campsite. Carry rain protection, warm layers and enough water for the day."),
    heading("Day 3: Krishna Temple and Yulla Kanda Lake"),
    paragraph("Start from camp after checking the weather. The lake sits at roughly 3,895 metres. Allow time to descend safely and return to the village or an agreed overnight stop. Follow local guidance at the temple and avoid entering the sacred water."),
    heading("Day 4: Onward travel from Kinnaur"),
    paragraph("Keep a buffer for road delays, especially if you have a fixed train or flight. Confirm forest permissions and snow conditions before departure, carry government ID, and share your itinerary before you lose signal. [Compare Humsafar's guided Yulla Kanda trek](/packages/yulla-kanda-trek-3d-2n-or-world-s-highest-krishna-temple) for its specific pickup and camping plan."),
  ],
  "chopta-tungnath-deoriatal-trek-itinerary": [
    heading("Day 1: Sari village and Deoriatal"),
    paragraph("Start the short uphill walk from Sari to Deoriatal. Give yourself time for the descent if you are staying in the village. Confirm designated camping locations with your host or trek operator before carrying overnight gear to the lake."),
    heading("Day 2: Transfer to Chopta"),
    paragraph("Use the drive to Chopta as a lighter day. Settle into your stay, check the next morning's trail conditions and arrange an early breakfast. Carry rain protection and footwear suited to the current surface."),
    heading("Day 3: Tungnath and Chandrashila"),
    paragraph("Start at the Chopta trailhead and climb to Tungnath. Continue to Chandrashila only when the weather and trail allow. A closed temple, ice or poor visibility can change the plan, so set a turnaround time with your guide."),
    heading("Day 4: Return from Chopta"),
    paragraph("Leave a buffer for mountain roads on the drive back. Check the [Uttarakhand Tourism Chopta guide](https://uttarakhandtourism.gov.in/public/destination/chopta) for route context and confirm current access locally. See the [Chopta–Tungnath–Deoriatal tour](/packages/chopta-tungnath-deoriatal) for the operator's own trip length and inclusions."),
  ],
  "manali-kasol-jibhi-itinerary-6-days": [
    heading("Days 1 and 2: Manali, the Atal Tunnel and Sissu"),
    paragraph("Use the first day for Old Manali and Hadimba Temple. Keep the second for Sissu through the Atal Tunnel, with Solang as a possible stop. Check road access and choose a reachable backup near Manali if snow or traffic closes the route."),
    heading("Days 3 and 4: Kasol and the Parvati Valley"),
    paragraph("Transfer to Kasol and leave the afternoon for the market and riverside paths. Walk to Chalal the next morning if the trail is open, or visit Manikaran Sahib. Confirm what the camp or guesthouse supplies before deciding how much gear to carry."),
    heading("Days 5 and 6: Jibhi and the return journey"),
    paragraph("Drive to Jibhi and spend the afternoon around the village and waterfall. For the last day, choose the Jalori Pass and Serolsar Lake outing only if the route is open and your departure allows it. If you have an early bus, stay around Jibhi and start back sooner."),
    heading("Plan the road transfers"),
    paragraph("Avoid adding sightseeing to every transfer day. Ask your driver how long each leg is taking that week, and keep the longest delay buffer before the return trip. Compare with the [Manali, Kasol and Jibhi group itinerary](/packages/himachal-backpacking-tour-manali-kasol-and-jibhi-5d-4n) for pickup and inclusions."),
  ],
  "ultimate-goa-travel-guide-itinerary": [
    heading("Day 1: Panjim and Fontainhas"),
    paragraph("Start in Panjim and explore Fontainhas on foot in the cooler part of the day. Keep time for the Latin Quarter's lanes and cafés. These are residential streets, so ask before photographing people or entering private property."),
    heading("Day 2: Old Goa heritage and a North Goa evening"),
    paragraph("Visit the Basilica of Bom Jesus and the nearby churches in Old Goa before driving north. If you want an evening in Anjuna or Vagator, plan the ride home before you go. You can use the evening for a meal by the coast if you prefer a quieter day."),
    heading("Day 3: Palolem or Agonda in South Goa"),
    paragraph("Choose one South Goa base instead of crossing the state repeatedly. Palolem has more activity around the main beach, while Agonda suits a slower stay. Check lifeguard flags before entering the sea and confirm any boat plans locally."),
    heading("Day 4: A waterfall excursion or a short departure day"),
    paragraph("If Dudhsagar is a priority, give it a full excursion window and confirm seasonal access and the authorised transport arrangements. Leave it for another trip if you need to catch an early flight. Compare pick-up, transport and sightseeing with the [four-day Goa package](/packages/goa-group-tour-package-4-days-3-nights)."),
  ],
  "mcleodganj-travel-guide-cafes-culture": [
    heading("Start with the Tibetan quarter"),
    paragraph("Give your first morning to the Tsuglagkhang complex and the area around Temple Road. Check opening details before visiting and follow posted rules around worship and photography. Leave time to walk back through the small shops and stalls near the square."),
    heading("Combine Bhagsu and Dharamkot"),
    paragraph("Visit Bhagsunag and walk toward the waterfall when the path is open. Make Dharamkot your second stop for a café lunch or a slower afternoon. In rain, shorten the waterfall walk and leave the exposed sections for a dry day."),
    heading("Decide whether to add Triund"),
    paragraph("Use a separate day for Triund, rather than squeezing it into a café and monastery itinerary. Check the weather, opening status, turnaround time and requirements for a guide or overnight stay before you leave."),
    heading("Choose where to stay"),
    paragraph("Stay around central McLeodganj for the easiest walking access to the monastery and market, or pick Dharamkot if you want a quieter base. Ask about road access if you have heavy luggage. For an organised option, see the [McLeodganj and Triund trip](/packages/mcleodganj-and-triund-trek-4-days)."),
  ],
  "kuari-pass-trek-itinerary-guide": [
    heading("Day 1: Rishikesh to the Joshimath area"),
    paragraph("Keep the first day for the road transfer. Check the agreed meeting point, trailhead and return plan with your guide before leaving Rishikesh. Overnight near the start of the trek."),
    heading("Days 2 and 3: Forest trail and Khullara"),
    paragraph("Follow the agreed approach from the Dhak or Karchi side. Camps vary by operator and conditions. Allow a steady pace through the forest and confirm water availability before the climb toward Khullara."),
    heading("Day 4: Kuari Pass"),
    paragraph("Set out early if the route is safe. Uttarakhand Tourism lists the pass at 3,815 metres. Your guide may use the pass as a turnaround point or continue toward Tali if that is the agreed route and conditions allow it."),
    heading("Days 5 and 6: Auli and return to Rishikesh"),
    paragraph("Descend via the open exit route toward Tali and Auli, then keep the final day for the drive to Rishikesh. Compare the [Uttarakhand Tourism route](https://www.uttarakhandtourism.gov.in/activity-trek-details/Kuari%20Pass) with the [Humsafar Kuari Pass package](/packages/kuari-pass-trek-uttarakhand-6-days-winter-trek). Check the actual trailhead, camps, permits and snow equipment before paying."),
  ],
  "spiti-valley-full-circuit-itinerary-9-days": [
    heading("Days 1 to 3: Narkanda, Sangla and Kalpa"),
    paragraph("Start from Shimla or Narkanda and break the drive in Kinnaur. Stay around Sangla and add Chitkul if the side road is open. Use Kalpa as the next overnight stop before heading toward Spiti. Keep enough time to travel these legs in daylight."),
    heading("Days 4 to 6: Tabo, Dhankar and Kaza"),
    paragraph("Drive to Tabo via Nako. Add Gue only if the road and daylight allow. Continue toward Kaza with time for Dhankar, and keep the first day at higher altitude light. Use the next day for a selection of Key Monastery, Hikkim, Komic and Langza, rather than rushing every stop. Treat Pin Valley as a separate option if time permits."),
    heading("Days 7 and 8: Chandratal and the Manali exit"),
    paragraph("Leave Kaza toward Kunzum only after confirming road conditions. If Chandratal access and the designated camps are open, book the overnight stop before departing Kaza. The last part of the drive is slow, so leave a generous buffer for the onward route toward Manali."),
    heading("Day 9: Allow for delays before departure"),
    paragraph("Keep this day free for your return from Manali. If the Kunzum route is closed, return via Kinnaur instead and adjust the plan before booking onward transport. Check the [district road status](https://hplahaulspiti.nic.in/road-status/) and compare the [Humsafar Spiti Full Circuit package](/packages/spiti-full-circuit) for its departure dates and inclusions."),
  ],
};

export function withLegacyGuideContent(slug, content) {
  if (!guides[slug]) return content;
  const hasBody = content.some((block) => (
    block?.text?.trim() || block?.url || block?.items?.length
  ));
  return hasBody ? content : guides[slug];
}
