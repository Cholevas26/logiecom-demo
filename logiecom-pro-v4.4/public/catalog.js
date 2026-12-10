export const catalog=[
{id:'MS-S123',name:'SUPER 1-2-3 — Ράφι οργάνωσης',category:'Ράφια',price:149,desc:'Ενδεικτική μονάδα 1 × 0,5 × 2 m, 5 επίπεδα.',art:'shelf'},
{id:'MS-PAL',name:'Παλετοράφι — αρχικό φάτνωμα',category:'Παλετοράφια',price:490,desc:'Ενδεικτική μονάδα 2,7 × 1,1 × 4 m.',art:'rack'},
{id:'MS-LONG',name:'Ράφι μεσαίου τύπου',category:'Ράφια',price:249,desc:'Λύση αποθήκευσης κιβωτίων και picking.',art:'shelf'},
{id:'MS-ADD',name:'Πρόσθετο φάτνωμα παλετοραφιού',category:'Παλετοράφια',price:320,desc:'Ενδεικτική επέκταση συστήματος.',art:'rack'},
{id:'LG-MAG',name:'Μαγνητικές θήκες ετικετών',category:'Σήμανση',price:12,desc:'Σετ 10 τεμαχίων για κωδικοποίηση θέσεων.',art:'label'},
{id:'LG-BIN',name:'Κιβώτιο picking 400 × 300',category:'Κιβώτια',price:9.5,desc:'Ενδεικτικό κιβώτιο οργάνωσης μικροϋλικών.',art:'bin'},
{id:'LG-PROT',name:'Προστατευτικό ορθοστάτη',category:'Ασφάλεια',price:45,desc:'Επιλογή βάσει τεχνικής συμβατότητας.',art:'protect'},
{id:'LG-PACK',name:'Πάγκος συσκευασίας',category:'Εξοπλισμός',price:290,desc:'Ενδεικτικός σταθμός προετοιμασίας παραγγελιών.',art:'bench'},
{id:'LG-SCAN',name:'Barcode scanner',category:'Auto-ID',price:79,desc:'Ενδεικτικός αναγνώστης κωδικών.',art:'scan'},
{id:'LG-TAPE',name:'Ταινίες συσκευασίας — σετ',category:'Συσκευασία',price:15,desc:'Αναλώσιμα προετοιμασίας αποστολών.',art:'tape'}];

export const families={light:['SUPER 1-2-3','UNIRACK','UNISHELF'],heavy:['SUPER 4-5-6','SUPERBUILD','UNIBUILD','SUPERBO'],special:['Συστήματα ραουλοδρόμων','Κινητά συμπαγή ράφια','UNICANT','SUPERCANT','DRIVE-IN','Scalere','Συστήματα κρεμαστών ενδυμάτων','Ράφια ελαστικών'],construction:['Μεσοπατώματα TS','Μεταλλικά πατάρια','Πολυεπίπεδα ράφια με διαδρόμους','Αυτοφερόμενες αποθήκες','Κάθετα συστήματα αποθήκευσης','Εξωτερικές μεταλλικές σκάλες','Βάσεις φωτοβολταϊκών','Προστατευτικά κιγκλιδώματα'],retail:['EUROSCACCO','Ταμεία καταστημάτων','Έπιπλα design (εκτός ONO)','Μεταλλικά ερμάρια','Πάγκοι εργασίας','Εξαρτήματα και παρελκόμενα']};
export const familyLabels={light:'Ελαφρά & ημιβαρέα ράφια',heavy:'Βαρέα συστήματα',special:'Ειδικές λύσεις αποθήκευσης',construction:'Μεταλλικές κατασκευές',retail:'Retail & εξοπλισμός'};
const familyArt={light:'family-light.jpg',heavy:'family-heavy.jpg',special:'family-special.jpg',construction:'family-construction.jpg',retail:'family-retail.jpg'};
export const familyCatalog=Object.entries(families).flatMap(([group,names])=>names.map((name,i)=>({id:`MS-F-${group.toUpperCase()}-${i+1}`,name,category:familyLabels[group],group,price:null,desc:'Σειρά METALSISTEM Solutions · Κατόπιν μελέτης και επιβεβαίωσης.',image:familyArt[group],quoteOnly:true})));
export const allProducts=[...catalog,...familyCatalog];
export const productGroups={ 'Ράφια':'light','Παλετοράφια':'heavy','Κιβώτια':'retail','Εξοπλισμός':'retail','Σήμανση':'retail','Ασφάλεια':'retail','Auto-ID':'retail','Συσκευασία':'retail' };
const normalize=v=>String(v??'').toLocaleLowerCase('el').normalize('NFD').replace(/\p{Diacritic}/gu,'');
export function selectProducts({query='',category='',group='all',sort='default'}={}){const q=normalize(query).trim();const items=allProducts.filter(p=>(!category||p.category===category)&&(group==='all'||(p.group||productGroups[p.category])===group)&&normalize(`${p.name} ${p.id} ${p.desc} ${p.category}`).includes(q));if(sort!=='default')items.sort((a,b)=>a.price==null?(b.price==null?0:1):b.price==null?-1:(sort==='asc'?1:-1)*(a.price-b.price));return items;}
