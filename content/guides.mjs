export const categories = [
  { id: 'tech', title: 'tech & devices', description: 'connections, accounts, and the things on your screen.' },
  { id: 'home', title: 'around the house', description: 'small household problems and when to call for help.' },
  { id: 'life', title: 'life admin', description: 'money, deliveries, and paperwork that need attention.' }
];

export const guides = [
  {
    id: 'wifi', category: 'tech', title: 'wi-fi won’t connect', summary: 'figure out whether it’s your device, your network, or an outage.', keywords: 'wifi internet network router offline connection password',
    first: 'if the network belongs to a workplace, school, or landlord, check with its administrator before changing router settings.',
    steps: [
      'check that airplane mode is off and wi-fi is on. choose the network again and check the password, including capital letters.',
      'try the same network on another device. if both devices fail, the router or internet service is more likely to be the problem. if only one fails, focus on that device.',
      'for a home network, unplug the modem and router from power for 30 seconds, then reconnect the modem first and the router after it starts. give them a few minutes to reconnect.',
      'if other devices work, restart the affected device. if you know the network password, forget the network in wi-fi settings and reconnect.'
    ],
    branches: [
      { label: 'on Windows 11', text: 'open Settings > Network & internet > Wi-Fi. check that wi-fi is on, then open Manage known networks to forget a network before reconnecting.' },
      { label: 'connected but no internet', text: 'try another website or app. if nothing loads on any device, use mobile data to check your provider’s outage page or call its support number.' },
      { label: 'at a hotel or café', text: 'open a browser and look for a sign-in page. avoid entering banking passwords on a shared device.' }
    ],
    next: 'if the router lights indicate a fault or the connection still fails on several devices, tell your provider what you tried and whether other devices can connect.',
    source: { label: 'microsoft’s wi-fi troubleshooting', url: 'https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows' }
  },
  {
    id: 'slow-device', category: 'tech', title: 'your device is slow', summary: 'narrow down a slow computer or phone without deleting important files.', keywords: 'computer phone laptop performance lag freezing slow',
    first: 'save open work before closing apps or restarting. if a device is unusually hot, unplug it and let it cool before continuing.',
    steps: [
      'note whether everything is slow or just one app or website. try a different app to compare.',
      'close unused apps and extra browser tabs, then restart the device. wait until startup finishes before testing again.',
      'check for system and app updates using the device’s own settings or official app store. keep it plugged in during updates.',
      'check free storage in system settings. if space is nearly full, back up important files and use the storage guide before deleting anything.'
    ],
    branches: [
      { label: 'one website is slow', text: 'try another website on the same connection. if only one is affected, try another browser or check the site provider’s status page.' },
      { label: 'one app is slow', text: 'check for an update and try reopening it. before reinstalling, confirm that its local data is backed up.' },
      { label: 'the device keeps overheating', text: 'stop using it and contact the manufacturer or a trusted repair service. don’t cover vents or keep charging a damaged device.' }
    ],
    next: 'if the slowdown persists, write down when it began, the device model, and any error message before contacting support.'
  },
  {
    id: 'password', category: 'tech', title: 'forgot your password', summary: 'recover an account without giving a stranger your reset code.', keywords: 'login sign in account reset locked recovery',
    first: 'start from the service’s official app or an address you type yourself, not a reset link in an unexpected message.',
    steps: [
      'check a password manager or saved passwords on a device you already trust. confirm the account name before trying again.',
      'on the official sign-in page, choose the password reset option and enter the email address or username associated with the account.',
      'check the recovery inbox or phone you registered, including the spam folder. request a new code if the old one has expired.',
      'set a unique password you don’t use elsewhere, then store it in a password manager. review the account’s recovery details after signing in.'
    ],
    branches: [
      { label: 'no access to the recovery email or phone', text: 'use the service’s official account recovery process. it may require identity checks or a waiting period.' },
      { label: 'a caller asks for the code', text: 'don’t share it. hang up and contact the service using a number or website you found independently.' },
      { label: 'work or school account', text: 'contact your organization’s help desk, which may control password resets and recovery methods.' }
    ],
    next: 'if you suspect someone else accessed the account, use the service’s security page to review sessions, sign out unknown devices, and update recovery options.'
  },
  {
    id: 'storage', category: 'tech', title: 'storage is full', summary: 'find what is taking space before removing anything.', keywords: 'space disk memory files photos backup iphone pixel mac',
    first: 'device storage and cloud storage are separate. check which one is full before paying for more space or deleting files.',
    steps: [
      'open your device’s storage settings and look for the largest categories, such as apps, videos, or downloads.',
      'remove apps you no longer use. check whether their data is saved elsewhere before uninstalling.',
      'review large downloads and videos. copy anything worth keeping to another location, then open the copy to confirm it works before deleting the original.',
      'check the trash or recently deleted folder before emptying it. don’t delete system files or backups you don’t understand.'
    ],
    branches: [
      { label: 'on iPhone', text: 'open Settings > General > iPhone Storage. select an app to see its size and options. offloading keeps its documents and data; deleting the app removes its related data.' },
      { label: 'on a Pixel phone', text: 'open Settings > Storage. review the categories or use Free up space to choose files. menu names can differ on other Android phones.' },
      { label: 'photos are synced', text: 'check how your photo service handles deletion first. deleting a synced photo may remove it from your other devices too.' }
    ],
    next: 'if storage fills again immediately or the numbers don’t make sense after a restart, contact the device maker with a screenshot of the storage breakdown.',
    source: { label: 'apple’s iPhone storage guide', url: 'https://support.apple.com/en-us/108429' }
  },
  {
    id: 'app', category: 'tech', title: 'an app isn’t working', summary: 'work out whether the issue is the app, its data, or its service.', keywords: 'application crash frozen update software android pixel',
    first: 'if the app contains unsaved work, try to save or export it before closing the app.',
    steps: [
      'write down the exact error and when it appears. check whether other apps and your internet connection work.',
      'close and reopen the app, then restart the device if it still fails.',
      'check the official app store or the app’s own update screen. install any available update and try the same action again.',
      'check the provider’s official status or support page for an outage. don’t download a “fix” from an unfamiliar pop-up.'
    ],
    branches: [
      { label: 'on a Pixel phone', text: 'open Settings > Apps > See all apps, select the app, then Storage and cache > Clear cache. this removes temporary data; Clear storage is different and can permanently remove app data.' },
      { label: 'the app needs a reinstall', text: 'first confirm your data is backed up and that you know how to sign back in. uninstalling can remove local data.' },
      { label: 'only one file fails', text: 'try a copy of a different file. preserve the original file and include its format when asking the app provider for help.' }
    ],
    next: 'if it still fails, contact the app provider with the app version, device model, error text, and the steps that reproduce the problem.',
    source: { label: 'google’s Pixel storage and cache guide', url: 'https://support.google.com/pixelphone/answer/2840863?hl=en' }
  },
  {
    id: 'suspicious', category: 'tech', title: 'a message looks suspicious', summary: 'check a strange text or email without following its links.', keywords: 'scam phishing email text security fraud link bank',
    first: 'don’t click the link, open an attachment, call the number in the message, or share a verification code.',
    steps: [
      'look for pressure to act immediately, demands for payment, or an unexpected request for a password or code. a familiar name or logo can be copied.',
      'open the company’s official app or type its website address yourself. check for the same notice in your account.',
      'if you still need to verify it, contact the organization using a phone number from a card, statement, or official website you found independently.',
      'report the message using your email or phone provider’s reporting tools, then delete it.'
    ],
    branches: [
      { label: 'you entered a password', text: 'change it on the official site immediately, change it anywhere else you reused it, and review account recovery options and recent sign-ins.' },
      { label: 'you gave payment details', text: 'contact your bank or card issuer promptly using a trusted number. tell them what you shared and ask how to protect the account.' },
      { label: 'someone gained remote access', text: 'disconnect the device from the internet and contact a trusted technician. use a different trusted device to change affected passwords.' }
    ],
    next: 'in the united states, you can report suspected fraud to the federal trade commission. keep a copy of the message without interacting with it.',
    source: { label: 'ftc advice on scam messages', url: 'https://consumer.ftc.gov/consumer-alerts/2024/10/three-ways-scammers-try-steal-your-money' }
  },
  {
    id: 'bluetooth', category: 'tech', title: 'bluetooth won’t pair', summary: 'reconnect headphones, speakers, or a keyboard.', keywords: 'bluetooth headphones speaker keyboard wireless pairing',
    first: 'charge the accessory and keep it close to the device. make sure it isn’t already connected to another phone or computer.',
    steps: [
      'turn bluetooth off and on in your device’s settings, then turn the accessory off and on.',
      'put the accessory into pairing mode using its manufacturer’s instructions. being powered on is not always the same as being discoverable.',
      'open bluetooth settings, select the accessory, and accept the pairing prompt. if a code appears on both screens, check that it matches.',
      'if it was paired before but won’t reconnect, forget or remove it from bluetooth settings and pair it again.'
    ],
    branches: [
      { label: 'headphones connect but there’s no sound', text: 'check the device’s audio output selector and the volume on both the device and headphones.' },
      { label: 'the accessory doesn’t appear', text: 'disconnect it from nearby devices and check the manual for its pairing-mode button or reset procedure.' },
      { label: 'a keyboard needs a code', text: 'type the displayed code on the keyboard being paired and follow the on-screen prompt.' }
    ],
    next: 'try the accessory with a second device. if it fails there too, contact the accessory maker; if other accessories also fail, contact the device maker.'
  },
  {
    id: 'printer', category: 'tech', title: 'the printer won’t print', summary: 'check the queue, connection, paper, and ink in a useful order.', keywords: 'printing printer offline queue paper ink toner',
    first: 'if paper is jammed, turn the printer off and follow the model’s removal instructions. don’t pull hard on a torn sheet.',
    steps: [
      'check the printer screen for an error, and make sure it has paper and enough ink or toner. close any open covers.',
      'check that the printer and computer are on the same wi-fi network, or that the usb cable is firmly connected.',
      'open the print queue on your device. cancel a stuck job, confirm the correct printer is selected, and send a one-page test.',
      'restart both the printer and the device. if the printer can print its own test page but not a document, the connection or device setup may be the issue.'
    ],
    branches: [
      { label: 'the printer says offline', text: 'check its network connection and look for an offline or paused setting in the print queue. reconnect it using the manufacturer’s instructions if needed.' },
      { label: 'the page is blank or streaky', text: 'check ink or toner levels and use the printer’s built-in cleaning or diagnostic tools as described in its manual.' },
      { label: 'only one document fails', text: 'try a different file or print a single page. if that works, export a fresh copy of the original and try again.' }
    ],
    next: 'if the printer’s own test page fails, contact its maker with the model number and exact error. avoid random driver download sites.'
  },
  {
    id: 'charging', category: 'tech', title: 'your phone won’t charge', summary: 'isolate a cable, adapter, outlet, or device problem safely.', keywords: 'phone charging battery cable power charger iphone',
    first: 'stop if the phone or charger is swollen, damaged, smoking, or unusually hot. unplug it if safe and contact the manufacturer or a repair professional.',
    steps: [
      'check for a loose connection. try a different wall outlet and a compatible cable and adapter that you know work.',
      'look for visible damage to the cable or adapter. don’t use a frayed cable or force a connector into the phone.',
      'if the battery is completely empty, leave the phone on a working charger for 30 minutes, then check the screen again.',
      'if the phone turns on, restart it and check whether the charging symbol appears when the cable is connected.'
    ],
    branches: [
      { label: 'liquid warning on iPhone', text: 'disconnect the cable and leave the phone in a dry area with airflow. follow apple’s instructions before trying again; don’t use heat, compressed air, or rice.' },
      { label: 'wireless charging works but cable charging doesn’t', text: 'the cable or connector may be involved. don’t insert metal tools into the port; ask the manufacturer or a repair shop to inspect it.' },
      { label: 'the outlet works but another cable doesn’t', text: 'note which combinations you tested and contact the phone maker or a trusted repair shop.' }
    ],
    next: 'back up your phone if it can still turn on. a repair professional can inspect the port and battery without risking damage from improvised tools.',
    source: { label: 'apple’s liquid-detection guidance', url: 'https://support.apple.com/en-us/102643' }
  },
  {
    id: 'power-outage', category: 'home', title: 'the power went out', summary: 'check the scope, protect food, and avoid unsafe backup power.', keywords: 'electricity blackout power refrigerator freezer outage storm',
    first: 'stay away from fallen power lines and report them to the utility or emergency services. use flashlights rather than candles.',
    steps: [
      'check whether nearby homes or hallway lights are also out. report the outage through your utility’s official phone number or outage page.',
      'keep refrigerator and freezer doors closed. an unopened refrigerator keeps food cold for about four hours; a full freezer can hold its temperature for about 48 hours.',
      'unplug sensitive electronics to reduce the risk of damage when power returns. leave one light on so you can tell when it returns.',
      'plan for safe heating or cooling and for any medical equipment or refrigerated medicine. contact your provider about medicine and seek a safe location if needed.'
    ],
    branches: [
      { label: 'using a generator', text: 'never run it indoors, in a garage, or near doors and windows. keep it outdoors at least 20 feet from windows and follow its instructions.' },
      { label: 'only your home is affected', text: 'check the utility’s outage information and contact your landlord or an electrician. don’t touch electrical equipment if you see water, sparks, or damage.' },
      { label: 'food has warmed up', text: 'use a food thermometer. discard perishable food exposed to temperatures above 40°F for more than two hours; never taste food to test its safety.' }
    ],
    next: 'if you smell gas, leave the area and call your utility or emergency services from outside. don’t operate switches or appliances on your way out.',
    source: { label: 'red cross power outage safety', url: 'https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/power-outage.html' }
  },
  {
    id: 'sink-leak', category: 'home', title: 'water is leaking under the sink', summary: 'contain the water and tell a plumber what is leaking.', keywords: 'water leak sink pipe plumbing dripping cabinet shutoff',
    first: 'if water is near an outlet or electrical equipment, stay clear and contact a professional. don’t touch electrical items while standing in water.',
    steps: [
      'stop using the sink. put a bucket or towels under the leak and move stored items out of the wet area.',
      'look for the source without taking pipes apart. note whether water appears when the faucet is running, when the sink drains, or even when neither is in use.',
      'if the leak continues, close the sink’s shutoff valves if you can reach them safely and know how. if they won’t turn easily, don’t force them.',
      'dry the area and photograph the leak. contact your landlord or a plumber, especially if water is spreading or the shutoff doesn’t stop it.'
    ],
    branches: [
      { label: 'water leaks only while draining', text: 'leave the sink unused and tell the plumber the drain appears involved. keep the bucket in place.' },
      { label: 'water keeps running', text: 'if the local valves don’t stop it and you know the main water shutoff, close it. otherwise call your landlord or an emergency plumber.' },
      { label: 'you rent', text: 'report the leak promptly and ask who handles emergency repairs. keep your photos and the time you reported it.' }
    ],
    next: 'don’t use chemical sealants as a substitute for a repair. keep the area dry and arrange repair before water damages cabinets or flooring.'
  },
  {
    id: 'drain', category: 'home', title: 'the sink drains slowly', summary: 'try a few low-risk checks before calling a plumber.', keywords: 'clog blocked sink drain water plunger slow',
    first: 'if you already used a chemical drain cleaner, follow its label and don’t add another cleaner or use a plunger: splashes can cause injury.',
    steps: [
      'stop adding water if the sink is close to overflowing. wait for the level to go down, or carefully remove some water into a bucket.',
      'remove visible debris from the stopper or strainer while wearing gloves. put it in the trash, not back down the drain.',
      'if the fixture and plunger instructions allow it, use a sink plunger over the drain with enough water to cover the cup. clean the plunger afterward.',
      'run a small amount of water to check progress. if it backs up again, stop rather than filling the sink.'
    ],
    branches: [
      { label: 'more than one drain is backing up', text: 'stop using the affected fixtures and contact a plumber or landlord. a shared drain may be involved.' },
      { label: 'there is a garbage disposal', text: 'turn it off and disconnect power before checking it. never put your hand into the disposal; follow its manual.' },
      { label: 'a bathroom stopper is removable', text: 'remove hair from the stopper if it lifts out easily. don’t force the mechanism or dismantle plumbing you’re unsure about.' }
    ],
    next: 'call a plumber if the blockage returns, there’s a leak, or the drain won’t clear. mention any chemical cleaner you used.'
  },
  {
    id: 'alarm-chirp', category: 'home', title: 'a smoke alarm is chirping', summary: 'distinguish a warning chirp from an emergency alarm.', keywords: 'smoke detector alarm beep chirp battery carbon monoxide fire',
    first: 'if an alarm sounds for smoke or carbon monoxide, or you suspect either danger, get everyone outside and call emergency services from a safe place.',
    steps: [
      'identify which alarm is chirping and check its label or manual for the meaning of that pattern. combination smoke and carbon monoxide alarms can use different signals.',
      'for an alarm with a replaceable battery, follow its instructions to replace the battery promptly, then test the alarm.',
      'check the manufacture or replacement date. smoke alarms generally need replacement after 10 years; follow the manufacturer’s replacement schedule for your model.',
      'if it still chirps or is hardwired, contact the manufacturer, landlord, or a qualified electrician. keep a working alarm in place.'
    ],
    branches: [
      { label: 'sealed battery', text: 'don’t try to pry out the battery. follow the manufacturer’s instructions for replacing the entire alarm when it signals end of life.' },
      { label: 'hardwired alarm', text: 'it may also have a backup battery. follow the model instructions and use a qualified electrician for wiring work.' },
      { label: 'you rent', text: 'tell your landlord immediately which alarm is chirping and whether changing a replaceable battery helped.' }
    ],
    next: 'never leave the alarm disabled. test smoke alarms monthly and follow the maker’s maintenance instructions.',
    source: { label: 'red cross fire safety equipment', url: 'https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire/fire-safety-equipment.html' }
  },
  {
    id: 'laundry-stain', category: 'home', title: 'you stained your clothes', summary: 'treat a fresh stain without setting it in.', keywords: 'laundry stain clothes fabric wash grease coffee',
    first: 'check the care label first. if the item is dry-clean only, blot the stain and take it to a cleaner rather than soaking it.',
    steps: [
      'blot excess liquid with a clean cloth or paper towel. don’t rub, which can spread the stain or damage the fabric.',
      'for washable fabric, rinse the back of the stain with cool water if the care label permits. this helps push material out rather than deeper in.',
      'test a small amount of laundry detergent on an inconspicuous area first. if the fabric tolerates it, gently work it into the stain and follow the detergent instructions.',
      'wash according to the care label. check the stain before using a dryer; heat can make some stains harder to remove.'
    ],
    branches: [
      { label: 'grease or oil', text: 'blot off excess oil first. use a small amount of laundry detergent on washable fabric, then wash as the care label allows.' },
      { label: 'delicate or unknown fabric', text: 'skip soaking and strong cleaners. ask a professional cleaner and tell them what caused the stain.' },
      { label: 'the stain remains', text: 'air-dry the item and repeat a safe treatment or consult a cleaner. don’t mix cleaning chemicals.' }
    ],
    next: 'when taking an item to a cleaner, identify the stain and anything already applied so they can choose a suitable treatment.'
  },
  {
    id: 'lost-wallet', category: 'life', title: 'you lost your wallet', summary: 'protect cards and identity first, then replace what’s missing.', keywords: 'wallet lost stolen debit credit id freeze identity theft cards',
    first: 'if you believe you’re in immediate danger, move somewhere safe and contact local emergency services.',
    steps: [
      'check likely places and contact the last location you visited, but don’t wait to protect your cards if the wallet may be stolen.',
      'lock or freeze payment cards in your bank’s official app if available, or call the issuer using a trusted number. report missing cards and ask whether replacements are needed.',
      'review recent transactions and report any you don’t recognize. make a list of the identification and other cards that were in the wallet.',
      'contact the relevant issuing agencies to replace identification and other cards. follow their official instructions rather than a link sent by a stranger.'
    ],
    branches: [
      { label: 'identity documents were inside', text: 'in the united states, consider a free credit freeze with each of the three credit bureaus. a freeze can make it harder for someone to open new credit in your name.' },
      { label: 'you see accounts you didn’t open', text: 'contact the affected companies and use IdentityTheft.gov for a recovery plan in the united states.' },
      { label: 'your keys were with an address', text: 'contact your landlord or a locksmith about securing your home. don’t publish your address while asking for the wallet back.' }
    ],
    next: 'watch account activity after replacing cards. keep a record of the dates and people you contacted.',
    source: { label: 'ftc guidance on credit freezes', url: 'https://consumer.ftc.gov/consumer-alerts/2025/09/get-credit-freeze-stop-identity-thieves' }
  },
  {
    id: 'unknown-charge', category: 'life', title: 'you don’t recognize a charge', summary: 'check the details, then contact the card issuer promptly.', keywords: 'bank card unauthorized transaction charge fraud statement',
    first: 'use your bank’s official app or a number from the back of your card. don’t use a phone number in an unexpected message about the charge.',
    steps: [
      'check the amount, date, merchant description, and any receipt. some businesses bill under a different name, and a pending amount may change.',
      'check whether a household member, subscription, or merchant you used could explain it. avoid sharing the full card number while asking around.',
      'if it remains unfamiliar, contact your bank or card issuer promptly. explain that you don’t recognize the transaction and ask about locking the card and disputing it.',
      'save the transaction details, case number, and any written confirmation. follow the issuer’s instructions and deadlines.'
    ],
    branches: [
      { label: 'you recognize the merchant but the amount is wrong', text: 'contact the merchant through its official channel first if appropriate, and ask your issuer about dispute deadlines while you investigate.' },
      { label: 'there are several unfamiliar charges', text: 'tell the issuer about all of them and ask whether the card or account should be replaced.' },
      { label: 'the charge is still pending', text: 'ask the issuer what you can do now and when a formal dispute can be filed. keep monitoring the account.' }
    ],
    next: 'follow up if a promised response doesn’t arrive. rules and deadlines vary by account type and location, so ask the issuer for the applicable process.'
  },
  {
    id: 'subscription', category: 'life', title: 'cancel a subscription', summary: 'find who bills you, cancel with them, and keep proof.', keywords: 'recurring payment subscription cancel trial app billing refund',
    first: 'deleting an app or closing a browser tab usually doesn’t cancel a subscription.',
    steps: [
      'check a receipt or statement to see who bills you: the service itself, an app store, or another provider.',
      'sign in through that provider’s official app or website and find its subscription or billing settings. review the renewal date and any stated cancellation terms.',
      'complete every confirmation step. save the confirmation email or a screenshot showing the service, date, and cancellation status.',
      'check the next statement. if a charge appears after cancellation, contact the billing provider with your confirmation.'
    ],
    branches: [
      { label: 'billed through an app store', text: 'open that store’s subscription settings using the account that made the purchase. cancel there if it manages the subscription.' },
      { label: 'you can’t find a cancel option', text: 'contact the billing provider through its official support channel. keep the date, request, and any replies.' },
      { label: 'the charge was never authorized', text: 'contact the card issuer promptly and ask about disputing it. in the united states, you can also report the issue to the ftc.' }
    ],
    next: 'if a provider keeps charging after you canceled, ask your card issuer about its dispute process and deadlines.',
    source: { label: 'ftc advice on stopping subscriptions', url: 'https://consumer.ftc.gov/consumer-alerts/2023/05/how-stop-subscriptions-you-never-ordered' }
  },
  {
    id: 'missing-package', category: 'life', title: 'a package is missing', summary: 'check delivery details and gather what the sender needs.', keywords: 'package delivery missing mail tracking usps shipped parcel',
    first: 'avoid delivery texts asking you to pay through an unfamiliar link. open the carrier’s official site or app yourself.',
    steps: [
      'check the tracking number, delivery address, and latest scan in the carrier’s official tracking tool. save a screenshot of the status.',
      'look around your delivery area and ask household members, neighbors, or the building office if they accepted it. don’t enter someone else’s property.',
      'contact the carrier using its official support channel and give the tracking number and delivery address. ask whether there is a delivery photo or location note.',
      'contact the seller or sender with the order number and tracking result. ask about its replacement, refund, or investigation process.'
    ],
    branches: [
      { label: 'marked delivered but not found', text: 'tell the carrier and sender that the tracking says delivered but you could not locate it. keep the date and any case number.' },
      { label: 'sent with USPS', text: 'check tracking first. USPS says a missing mail search can be submitted starting seven days after mailing; its process has specific eligibility and timing rules.' },
      { label: 'the address was wrong', text: 'contact the sender and carrier promptly. ask whether the shipment can be redirected or must be returned.' }
    ],
    next: 'save correspondence and check the seller’s or payment provider’s claim deadlines while the investigation is open.',
    source: { label: 'usps missing mail instructions', url: 'https://www.usps.com/help/missing-mail.htm' }
  },
  {
    id: 'missed-bill', category: 'life', title: 'you missed a bill payment', summary: 'check the balance, pay safely, and ask about your options.', keywords: 'bill payment late due date utility rent money fees',
    first: 'if the bill involves a critical service such as electricity or housing, contact the provider promptly to ask about urgent assistance and deadlines.',
    steps: [
      'open the provider’s official website or app and check the balance, due date, payment history, and any late fee. don’t use a payment link in an unexpected text.',
      'check your bank account for a payment that may already be pending. avoid making a duplicate payment while you confirm.',
      'if you can pay, use the provider’s official payment method and save the confirmation number and date.',
      'if you can’t pay the full amount, contact the provider before the next deadline. ask about payment plans, fee waivers, and assistance programs.'
    ],
    branches: [
      { label: 'automatic payment failed', text: 'ask why it failed, check the payment method, and confirm whether you need to make a separate payment. don’t assume it will retry.' },
      { label: 'you disagree with the amount', text: 'ask for an itemized explanation and the dispute process. note any deadlines while you investigate.' },
      { label: 'the account is shared', text: 'check with the other account holder before paying, and agree who will contact the provider.' }
    ],
    next: 'once it’s resolved, set a calendar reminder a few days before the next due date or use automatic payment only if you can monitor the account.'
  }
];
