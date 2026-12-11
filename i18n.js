'use strict';
// UI translation is separate from catalog identifiers and customer-entered values.
// Source text is retained per DOM node, so a language switch never rewrites data.
(() => {
const categories={'O環':'O-rings','油封':'Oil seals','板':'Rubber sheets','條':'Rubber strips & cords','橡膠製品':'Rubber products','橡膠管':'Rubber hoses','手套':'Gloves','皮帶':'Belts','防震軟管':'Flexible expansion joints','塑膠地墊':'Floor mats','塑膠桌墊':'Table mats','海棉發泡':'Sponge & foam','石棉':'Asbestos products','塑膠管':'Plastic tubing','塑膠加工件':'Machined plastic parts','優力膠':'Polyurethane','聯軸器':'Couplings','塑膠板棒':'Plastic sheets & rods','加工':'Custom machining','其他':'Other materials','生活用品':'Household supplies','運費雜項':'Freight & miscellaneous'};
const dictionary={...categories,
 '安全企業行':'AC RUBBER','安全企業行首頁':'AC RUBBER home','安全企業行 AC RUBBER':'AC RUBBER — 安全企業行',
 '工業材料・密封零件・客製加工':'Industrial materials · Sealing components · Custom fabrication',
 '展示版':'DEMO','詢價與訂單為模擬操作':'Quotes and orders are simulated',
 '搜尋品名、規格、新舊料號':'Search names, specifications and part numbers',
 '輸入品名、規格或新舊料號':'Search products, specifications or part numbers',
 '搜尋材料':'Search materials','我的收藏':'My favorites','收藏':'Favorites','訂單紀錄':'Orders','購物車':'Cart','會員登入':'Sign in',
 '全部商品分類':'All categories','材料型錄':'Product catalog','料號快速訂購':'Quick order','選購指南':'Buying guide','聯絡我們':'Contact','公司簡介':'About us','我的詢價清單':'My quote list',
 '依分類找材料':'Shop by category','關閉分類':'Close categories','全部材料':'All products','找不到需要的規格？':'Need a different specification?',
 '提供料號或材料需求，':'Have a part number or material requirement?', '建立您的詢價清單。':'Build your quote list.','快速建立詢價':'Start a quick quote',
 '首頁':'Home','工業材料型錄':'Industrial materials catalog','每一個規格，':'The right material.','都有合適的':'For every ','材料。':'application.',
 '密封、耐磨、傳動與工程塑膠':'Seals, wear parts, power transmission and engineering plastics',
 '從品名到料號，讓選材更簡單。':'Find your next component by name or part number.',
 '瀏覽材料型錄':'Browse products','以料號快速查找':'Find by part number','筆材料規格':'product specifications','大商品分類':'product categories',
 '新舊料號':'Part numbers','一站查詢':'Old & new, in one place','精準選材 / 規格查詢':'MATERIAL SELECTION / SPECIFICATIONS',
 '分類示意':'Category illustration','密封材料分類示意':'Sealing components illustration','新舊料號交叉查詢':'Old and new part numbers',
 '完整分類與材質篩選':'Category and material filters','批次整理詢價清單':'Build quotes in batches','從材料分類開始':'Find your material',
 '查看全部 21 類':'View all 21 categories','橡膠板材':'Rubber sheets','材料精選':'Featured materials','依分類精選・查看完整規格':'Selected categories · Explore specifications',
 '材質':'Material','全部材質':'All materials','廠牌':'Brand','全部廠牌':'All brands','排序':'Sort by','原始資料順序':'Catalog order','新料號排序':'Part number','品名排序':'Product name','重設篩選':'Reset filters',
 '卡片檢視':'Grid view','清單檢視':'List view','搜尋結果':'Search results','尚未收藏材料':'No favorites yet','沒有找到符合的材料':'No matching materials',
 '點選商品上的愛心，就能把常用規格留在這裡。':'Use the heart on a product to save specifications here.',
 '試著縮短關鍵字，或取消材質與廠牌篩選。':'Try a shorter search or remove a material or brand filter.',
 '瀏覽全部材料':'Browse all products','瀏覽全部 38,302 筆材料':'Browse all 38,302 products','新料號未提供':'New part number not provided',
 '分類示意圖':'Category image','材質待確認':'Material to be confirmed','一般品':'Generic','價格請詢價':'Request a quote','加入購物車':'Add to cart',
 '上一頁':'Previous','下一頁':'Next','把需要的材料，一次整理好。':'All your materials. One organized list.',
 '加入購物車、調整數量，再產生模擬詢價單。':'Add products, set quantities and create a demo quote.',
 '查看詢價清單':'View quote list','工業材料與零件型錄':'Industrial materials & components','型錄服務':'Catalog','所有材料':'All products','料號快速查找':'Find a part number','採購協助':'Purchasing support','模擬訂單紀錄':'Demo order history','網站展示版':'Demonstration website',
 '價格、庫存與交期請以正式報價為準。':'Prices, availability and lead times require a formal quotation.',
 '商品圖片為分類示意，並非對應規格的實品照片。':'Images illustrate categories, not the exact listed specifications.',
 '詢價與訂單僅儲存於此瀏覽器，不會送出。':'Quotes and orders stay in this browser and are never submitted.',
 '圖片來源與資料說明':'Image credits & data notes','© 2026 安全企業行型錄展示':'© 2026 AC RUBBER catalog demo','資料版本：2026.12.02':'Data edition: 2026.12.02','開啟購物車':'Open cart','詢價清單':'Quote list',
 '關閉視窗':'Close dialog','減少數量':'Decrease quantity','增加數量':'Increase quantity','數量':'Quantity','材料規格詳情':'Product specifications','新料號':'New part number','原料號':'Original part number','材料分類':'Category','原資料未標示':'Not specified in source','未提供':'Not provided','未標示':'Not specified','硬度':'Hardness','顏色':'Color','價格／交期':'Price / lead time','請洽詢報價':'Please request a quote',
 '分類示意圖，非此規格實品':'Category image, not the exact specification',
 '圖片僅供辨識材料種類，請以實際產品為準。':'Image illustrates the category. Confirm the actual product before purchasing.',
 '規格與資料說明':'Specifications & source data','完整品名：':'Original Chinese description:','原始中文品名':'Original Chinese description',
 '英文名稱供瀏覽辨識，完整規格請核對原始中文品名。':'English names are browsing labels. Check the original Chinese description for full specifications.',
 '原檔未提供售價、即時庫存、交期或尺寸圖，請依正式報價與規格確認後採購。':'The source contains no prices, live stock, lead times or drawings. Confirm specifications and a formal quotation before purchasing.',
 '已收藏':'Saved','收藏材料':'Save product','請輸入 1 至 100,000 的整數數量。':'Enter a whole-number quantity from 1 to 100,000.',
 '單一材料數量上限為 100,000。':'The maximum quantity per product is 100,000.',
 '已加入購物車，可繼續選購或前往詢價。':'Added to cart. Continue browsing or build your quote.',
 '購物車與詢價清單':'Cart & quote list','您的購物車還是空的':'Your cart is empty','先找材料，再把需要的規格加入清單。':'Browse products and add the specifications you need.','開始選購材料':'Browse products',
 '展示模式：目前尚未連接報價、庫存與付款系統。您可以調整數量並產生模擬單據。':'Demo mode: pricing, inventory and payment systems are not connected. Adjust quantities and create a simulated document.',
 '金額待報價':'Total pending quotation','匯出清單':'Export list','建立模擬詢價':'Create demo quote','模擬下單':'Create demo order','建立模擬訂單':'Create demo order',
 '確認材料':'Review products','填寫需求':'Your requirements','完成展示單據':'Demo document created',
 '這是操作展示，不會對外送出詢價、扣款或安排出貨。聯絡資料可留空。':'This demo will not submit a quote request, charge you or arrange delivery. Contact details are optional.',
 '這是操作展示，不會對外送出訂單、扣款或安排出貨。聯絡資料可留空。':'This demo will not submit an order, charge you or arrange delivery. Contact details are optional.',
 '公司名稱（選填）':'Company (optional)','聯絡人（選填）':'Contact name (optional)','電子郵件（選填）':'Email (optional)','電話（選填）':'Phone (optional)',
 '例如：展示公司':'e.g. Demo Company','例如：王先生':'e.g. Alex Wang','請填寫聯絡電話':'Enter a contact number','需求備註':'Requirements / notes',
 '可填寫需求數量、規格確認或加工需求':'Describe quantities, specifications or custom fabrication requirements',
 '價格待確認':'Price to be confirmed','返回購物車':'Back to cart','確認建立模擬詢價':'Confirm demo quote','確認建立模擬訂單':'Confirm demo order',
 '模擬詢價已建立':'Demo quote created','模擬訂單已建立':'Demo order created','您的展示單據已建立':'Your demo document is ready',
 '這份單據只保存在此瀏覽器，沒有對外送出。':'This document is saved only in this browser. Nothing has been submitted.',
 '下載單據 CSV':'Download CSV','查看單據紀錄':'View document history','詢價與訂單紀錄':'Quotes & order history',
 '這裡顯示此瀏覽器建立的模擬單據，尚無實際付款、出貨與物流資料。':'These simulated documents were created in this browser. No real payments, shipments or tracking data are available.',
 '模擬建立・詢價單':'Demo created · Quote','模擬建立・訂單':'Demo created · Order','查看明細':'View details','匯出 CSV':'Export CSV','還沒有單據紀錄':'No documents yet',
 '將材料加入購物車後，即可體驗詢價與下單流程。':'Add products to your cart to try the quote and order flows.','前往選購':'Browse products','模擬單據明細':'Demo document details',
 '詢價單':'Quote','訂單':'Order','・模擬建立・未對外送出':' · Demo created · Not submitted','模擬建立':'Demo created','未對外送出':'Not submitted','材料':'Product','料號':'Part number','返回紀錄':'Back to history','再次加入購物車':'Add to cart again',
 '展示單據：未對外送出，價格、庫存與交期待正式確認':'Demo document: not submitted. Prices, availability and lead times require confirmation.',
 '分類':'Category','材料名稱':'Product name','價格':'Price','資料來源':'Data source','請詢價':'Request a quote','已匯出展示清單 CSV。':'Demo CSV exported.',
 '貼上新料號或原料號，每行一筆；料號與數量以逗號或 Tab 分隔。':'Paste one new or original part number per line. Separate the part number and quantity with a comma or Tab.',
 '料號與數量':'Part numbers and quantities','辨識料號':'Check part numbers','重複料號會提示您選擇正確規格。':'Ambiguous part numbers require you to choose the correct specification.',
 '加入已辨識項目':'Add matched items','每次最多處理 200 行料號。':'You can check up to 200 lines at a time.','查看符合材料':'View matching products','請先輸入料號。':'Enter a part number first.',
 '材料選購指南':'Material selection guide','搜尋材料與料號':'Search products and part numbers',
 '輸入品名、規格、原料號或新料號。多個關鍵字可用空格分開，例如「O環 矽膠」。':'Search by name, specification or either part number. Separate keywords with spaces, e.g. “O-ring silicone”.',
 '縮小選材範圍':'Narrow your selection','先選左側材料分類，再依材質、廠牌篩選；點選材料查看完整品名與來源資料。':'Choose a category, then filter by material and brand. Open a product to view its full description and source.',
 '整理採購清單':'Organize your list','加入購物車後可調整數量，也可一次貼上多筆料號，快速建立需求清單。':'Adjust quantities in your cart, or paste multiple part numbers to build a list quickly.',
 '體驗詢價與下單':'Try quotes and orders','建立模擬詢價或訂單，並下載 CSV。本展示站不會發送資料、收款或安排出貨。':'Create demo quotes or orders and download CSV files. This site does not submit data, collect payments or arrange delivery.',
 '規格確認':'Confirm specifications','商品圖片僅供分類辨識。完整尺寸以原始品名為準；原檔未載明的單位、性能、價格與交期，需另行確認。':'Images illustrate categories. Refer to the original description for dimensions. Units, performance, prices and lead times not listed in the source require confirmation.',
 '材料資料':'Catalog data','材質、硬度與顏色根據原檔編碼表解讀；沒有提供的資料保持未標示。網站沒有實際報價、付款、庫存或出貨服務。':'Material, hardness and color follow the source coding table. Missing data remain unspecified. No real quotation, payment, inventory or delivery services are connected.',
 '分類示意圖片':'Category illustrations','下列網路圖片供此展示版的分類辨識使用，並非對應料號實拍，也不表示品牌或供應商關係。其餘分類使用本站繪製的線條示意。':'Online images help identify categories in this demo; they are not photographs of the listed parts and imply no supplier relationship. Other categories use line illustrations.',
 '圖片需要網路連線；來源無法載入時會改用分類示意圖。':'Online images need an internet connection. A category illustration appears if an image is unavailable.',
 '會員中心・展示模式':'Member center · Demo mode','這是展示會員介面，不會建立真實帳號，也不需要密碼。':'This demonstration does not create a real account and requires no password.',
 '顯示名稱':'Display name','輸入展示名稱':'Enter a display name','收藏、購物車與模擬單據會保存在此瀏覽器。':'Favorites, your cart and demo documents are saved in this browser.',
 '使用訪客模式':'Continue as guest','進入展示會員中心':'Enter demo member center','已將辨識成功的材料加入購物車。':'Matched products have been added to your cart.','已切換為訪客模式。':'You are now browsing as a guest.',
 '數量需為 1 至 100,000 的整數。':'Quantity must be a whole number from 1 to 100,000.',
 '此瀏覽器無法儲存資料，重新開啟後展示資料可能重設。':'This browser could not save data. Your demo information may reset when reopened.',
 '無/一般':'Generic / unspecified','NBR / 耐油':'NBR / oil resistant','矽膠 SE':'Silicone (SE)','全氟':'Perfluoroelastomer','高氟':'High-fluorine rubber','氟矽 FVMQ':'Fluorosilicone (FVMQ)','鐵氟龍 PTFE':'PTFE','鐵氟龍包覆矽膠':'PTFE-encapsulated silicone','鐵氟龍包覆VT':'PTFE-encapsulated VT','生膠':'Raw rubber','天然膠/乳膠 NR':'Natural rubber / latex (NR)','丁基 IIR':'Butyl rubber (IIR)','海巴隆 CSM':'CSM','PU / 優力膠':'Polyurethane (PU)','POM / 塑鋼':'POM','尼龍 / MC':'Nylon / MC','壓克力':'Acrylic','電木':'Bakelite','非石棉':'Non-asbestos','石墨':'Graphite','陶瓷':'Ceramic','玻璃纖維':'Fiberglass','軟木':'Cork','不鏽鋼/白鐵':'Stainless steel','品名看不出材質':'Material unspecified','SOLVAY(蘇威)':'SOLVAY','海令(-CX)':'Hailing (-CX)','日製(-JP)':'Japan-made (-JP)',
 '本色/未標示':'Natural / unspecified','白':'White','透明/半透明':'Clear / translucent','黑':'Black','紅':'Red','綠':'Green','藍':'Blue','黃':'Yellow','橘':'Orange','紫':'Purple','灰':'Gray','咖啡':'Brown','土朱':'Terracotta','粉紅':'Pink',
 'SICK O-Ring':'SICK O-Ring','Eezee 橡膠板材':'Eezee rubber sheets','Ellast RTI 聚氨酯材料':'Ellast RTI polyurethane','Exportico／TradeIndia 橡膠手套':'Exportico / TradeIndia gloves','CNC Technology 聯軸器':'CNC Technology couplings',
 '成立於 1971 年，專注橡塑膠與工業密封零件。':'Established in 1971, specializing in rubber, plastics and industrial sealing components.',
 '安全企業行提供橡塑膠板管、O 型環、油封與迫緊等材料，並承接異型押出、發泡及零配件設計加工。':'AC RUBBER supplies rubber and plastic sheets and tubing, O-rings, oil seals and gaskets, with custom extrusion, foam products and component fabrication.',
 '官網與聯絡資訊':'Official website & contact information','官方網站':'Official website','官網資料來源':'Official source','電話':'Phone','傳真':'Fax','電子郵件':'Email','營業地址':'Address','高雄市鹽埕區新興街209號':'No. 209, Xinxing St., Yancheng Dist., Kaohsiung City, Taiwan',
 '公司資訊依官網整理；此網站為型錄展示，詢價與訂單不會送出。':'Company information is based on the official website. This catalog is a demo; quotes and orders are not submitted.',
 '密封環與 AC 字母構成的品牌概念設計。':'A proposed brand identity combining a sealing ring with the letters AC.',
 'LOGO 設計':'Logo design','原始資料備註':'Original source note','英文名稱':'English browsing label',
 '加入詢價清單':'Add to quote list','複製電子郵件':'Copy email','公司名稱':'Company name','聯絡人':'Contact name',
 '語言入口':'Language entrance','開啟語言選擇入口':'Open the language entrance','回到頂端':'Back to top',
 '從用途開始，找到對的材料。':'Start with your application.','選擇用途，再挑選分類與規格。':'Choose an application, then explore categories and specifications.',
 '用途':'Application','規格':'Specification','依用途選材':'Browse by application',
 '密封與止漏':'Sealing','板材與緩衝':'Sheets & cushioning','管路與傳動':'Tubing & transmission','加工與其他':'Machining & more',
 '從密封零件開始':'Start with sealing components','依型式挑選 O 型環、油封或其他橡膠製品。':'Explore O-rings, oil seals and other rubber components by type.',
 '先選板材，再確認尺寸':'Choose your stock, then your dimensions','瀏覽橡膠板、發泡材料與塑膠板棒的規格。':'Explore specifications for rubber sheets, foam, and plastic sheets and rods.',
 '連接管路與傳動零件':'Explore tubing and transmission components','依需求查找軟管、塑膠管、皮帶與聯軸器。':'Find rubber hoses, plastic tubing, belts and couplings for your application.',
 '找到加工與周邊材料':'Find machining and related materials','從加工件或其他分類，繼續整理你的需求。':'Explore machined components and related categories to build your list.',
 '咖啡/棕':'Brown','HNBR 未標示顏色(僅O環)':'HNBR color unspecified (O-rings only)','卡其':'Khaki','琥珀':'Amber','米色':'Beige','深灰':'Dark gray','銀灰':'Silver gray',
 '安全企業行正式商標':'AC RUBBER official logo','品牌商標來源':'Brand logo source','網站使用安全企業行 Facebook 粉絲專頁的紅色正式商標。':'The website uses the official red logo from the AC RUBBER Facebook page.','Facebook 商標原圖':'Original logo on Facebook',
 '詢價單・模擬建立・未對外送出':'Quote · Demo created · Not submitted','訂單・模擬建立・未對外送出':'Order · Demo created · Not submitted'
};
let language='zh-Hant';try{if(localStorage.getItem('acrubber-language')==='en')language='en'}catch{}
const textMemory=new WeakMap(),attributeMemory=new WeakMap();
const englishNames=new Map();
function englishName(p){
 const types=[[/O[型形]?環|O[- ]?RING/i,'O-ring'],[/法蘭.*墊|法蘭迫緊/,'Flange gasket'],[/墊片|迫緊/,'Gasket'],[/油封/,'Oil seal'],[/圓條/,'Round cord'],[/膠條|異型條/,'Rubber strip'],[/手套/,'Gloves'],[/圓球|浮球/,'Ball'],[/聯軸器/,'Coupling'],[/腳墊|防震墊/,'Rubber pad'],[/吸盤/,'Suction cup'],[/風管/,'Air duct'],[/膠管|軟管|水管|油壓管/,'Hose'],[/圓棒|棒/,'Rod'],[/板/,'Sheet']];
 const type=types.find(([re])=>re.test(p.name))?.[1]||categories[p.category]||'Industrial component';
 const material=dictionary[p.material]||p.material;
 const dimensions=(p.name.match(/\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?\s*(?:mm|cm|公分|公厘|毫米|公尺|英吋|吋|英尺|尺|["']|m)(?:T|W|L|ID|OD|H)?/gi)||[]).map(x=>x.replace(/公分/g,'cm').replace(/公厘|毫米/g,'mm').replace(/公尺/g,'m').replace(/英吋|吋/g,' in').replace(/英尺/g,' ft').replace(/尺/g,' chi'));
 const model=p.name.match(/\b(?:AS|TC|SC|VC|VA|SB|TB|TCL|UHS|UN|USH|LBH|DUH|P|G|S)[- ]?\d+(?:[.-]\d+)*/i)?.[0];
 return [type,material&&!/未|unspecified/i.test(material)?material:'',model||'',dimensions.length?dimensions.join(' × '):''].filter(Boolean).join(' · ');
}
for(const p of window.CATALOG_DATA?.products||[]){if(!englishNames.has(p.name))englishNames.set(p.name,englishName(p))}
function translate(value){
 const text=String(value??''),trim=text.trim();if(!trim)return text;
 const plural=(n,word)=>`${n} ${word}${Number(String(n).replace(/,/g,''))===1?'':'s'}`;
 let out=dictionary[trim]??englishNames.get(trim);
 if(out===undefined){
  let m;
  if((m=trim.match(/^(\d[\d,]*) 筆(?:材料規格|材料|規格)$/)))out=plural(m[1],'specification');
  else if((m=trim.match(/^共 (\d[\d,]*) 筆材料$/)))out=plural(m[1],'product');
  else if((m=trim.match(/^共 (\d+) 項材料，數量合計 (.+)$/)))out=`${plural(m[1],'product')} · Total quantity ${m[2]}`;
  else if((m=trim.match(/^(\d+) 項材料 ／ 數量合計 (.+)$/)))out=`${plural(m[1],'product')} / Total quantity ${m[2]}`;
  else if((m=trim.match(/^(\d+) 項材料已整理完成。$/)))out=`${plural(m[1],'product')} ${m[1]==='1'?'has':'have'} been included.`;
  else if((m=trim.match(/^加入 (\d+) 項已辨識材料$/)))out=`Add ${m[1]} matched item${m[1]==='1'?'':'s'}`;
  else if((m=trim.match(/^「(.*)」搜尋結果$/)))out=`Results for “${m[1]}”`;
  else if((m=trim.match(/^第 (\d+) 頁$/)))out=`Page ${m[1]}`;
  else if((m=trim.match(/^(\d+) 度（依編碼）$/)))out=`${m[1]} degrees (from source code)`;
  else if((m=trim.match(/^(.+)分類示意圖?$/)))out=(categories[m[1]]||m[1])+' category illustration';
  else if((m=trim.match(/^(取消收藏|收藏|查看|移除) (.+)$/)))out=({取消收藏:'Unsave',收藏:'Save',查看:'View',移除:'Remove'}[m[1]])+' '+(englishNames.get(m[2])||m[2]);
  else if((m=trim.match(/^原料號[： ](.*)$/)))out='Original part no.: '+m[1];
  else if((m=trim.match(/^原 (.*)$/)))out='Original: '+m[1];
  else if((m=trim.match(/^(.+) ×$/)))out=(dictionary[m[1]]||m[1])+' ×';
  else if((m=trim.match(/^(.+) \(([\d,]+)\)$/)))out=(dictionary[m[1]]||m[1])+` (${m[2]})`;
  else if((m=trim.match(/^(.+) ／ 數量 (.+)$/)))out=`${m[1]} / Quantity ${m[2]}`;
  else if((m=trim.match(/^(.+)：數量需為 1 至 100,000 的整數。$/)))out=`${m[1]}: quantity must be a whole number from 1 to 100,000.`;
  else if((m=trim.match(/^(.+)：找不到料號，請確認輸入。$/)))out=`${m[1]}: no matching part number. Check your input.`;
  else if((m=trim.match(/^(.+)：有 (\d+) 筆相同料號，請選擇規格。$/)))out=`${m[1]}: ${m[2]} matching records. Please select a specification.`;
  else if((m=trim.match(/^歡迎，(.+)！目前為展示會員模式。$/)))out=`Welcome, ${m[1]}! You are in demo member mode.`;
  else if((m=trim.match(/^資料來自 (.+)／(.+) 工作表第 (\d+) 列。材質、顏色與硬度依原檔編碼對照表呈現。$/)))out=`Source: ${m[1]} / ${m[2]}, row ${m[3]}. Material, color and hardness follow the source coding table.`;
  else if((m=trim.match(/^資料來源：(.+)。匯入 ([\d,]+) 筆材料、(\d+) 個分類；保留新料號、原料號、原始品名與資料列位置。未重複匯入「O環\(原始\)」備份工作表。$/)))out=`Source: ${m[1]}. ${m[2]} products in ${m[3]} categories, with new and original part numbers, descriptions and row references. The backup O-ring worksheet is excluded to avoid double-counting.`;
  else if((m=trim.match(/^公司：(.*?)(?:　聯絡人：(.*))?$/)))out='Company: '+m[1]+(m[2]?' · Contact: '+m[2]:'');
  else if((m=trim.match(/^聯絡人：(.*)$/)))out='Contact: '+m[1];
  else if((m=trim.match(/^需求備註：(.*)$/)))out='Requirements: '+m[1];
  else if((m=trim.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2}) (上午|下午)([\d:]+) ｜ (\d+) 項材料(.*)$/)))out=`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')} ${m[5]} ${m[4]==='上午'?'AM':'PM'} | ${plural(m[6],'product')}${m[7]}`;
  else if((m=trim.match(/^(.+)：$/))&&dictionary[m[1]])out=dictionary[m[1]]+':';
  else out=trim;
 }
 return text.replace(trim,out);
}
function apply(root=document){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
  if(!node.parentElement||node.parentElement.closest('script,style,textarea,noscript,[data-no-i18n]'))continue;
  let record=textMemory.get(node);if(!record||record.last!==node.data)record={source:node.data,last:node.data};
  const next=language==='en'?translate(record.source):record.source;if(node.data!==next)node.data=next;record.last=next;textMemory.set(node,record);
 }
 root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(el=>{
  if(el.closest('[data-no-i18n]'))return;
  const records=attributeMemory.get(el)||{};
  for(const key of ['placeholder','title','aria-label','alt']){if(!el.hasAttribute(key))continue;const value=el.getAttribute(key);let r=records[key];if(!r||r.last!==value)r={source:value,last:value};const next=language==='en'?translate(r.source):r.source;if(value!==next)el.setAttribute(key,next);r.last=next;records[key]=r}attributeMemory.set(el,records);
 });
 document.documentElement.lang=language;
 document.title=language==='en'?'AC RUBBER | Industrial Materials Catalog':'安全企業行｜工業材料型錄';
 document.querySelectorAll('[data-language]').forEach(el=>{const active=el.dataset.language===language;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
}
window.I18N={get language(){return language},get locale(){return language==='en'?'en-US':'zh-TW'},categories,englishName,translate,apply,
 t(value){return language==='en'?translate(value):String(value??'')},
 setLanguage(next){language=next==='en'?'en':'zh-Hant';try{localStorage.setItem('acrubber-language',language)}catch{}apply(document)}
};
})();
