const slides = [

{
title:"جہاد نیوز",
category:"تازہ خبر",
description:"پاکستان، دنیا، سیاست، کاروبار، کھیل، ٹیکنالوجی اور عالمی خبروں کا معتبر اردو پلیٹ فارم۔",
image:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=80"
},

{
title:"پاکستان کی تازہ خبریں",
category:"پاکستان",
description:"ملک بھر کی اہم ترین خبریں، تجزیے اور خصوصی رپورٹس۔",
image:"https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1600&q=80"
},

{
title:"دنیا بھر کی اہم خبریں",
category:"دنیا",
description:"بین الاقوامی سیاست، معیشت، کھیل اور عالمی حالات۔",
image:"https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?w=1600&q=80"
},

{
title:"کھیلوں کی دنیا",
category:"اسپورٹس",
description:"کرکٹ، فٹبال اور دیگر کھیلوں کی تازہ خبریں۔",
image:"https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1600&q=80"
},

{
title:"کاروبار اور ٹیکنالوجی",
category:"ٹیکنالوجی",
description:"بزنس، اسٹارٹ اپس، مصنوعی ذہانت اور نئی ٹیکنالوجی۔",
image:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80"
}

];

let current = 0;

function loadSlider(){

const s = slides[current];

document.getElementById("heroSlider").innerHTML = `

<div class="hero-slide"
style="background-image:url('${s.image}')">

<div class="container">

<div class="hero-content">

<span class="hero-category">
${s.category}
</span>

<h1>
${s.title}
</h1>

<p>
${s.description}
</p>

<a href="#" class="hero-btn">
مزید پڑھیں
</a>

</div>

</div>

<button onclick="prevSlide()"
style="position:absolute;left:40px;top:50%;transform:translateY(-50%);font-size:28px;padding:12px 18px;border:none;border-radius:50%;background:white;color:black;cursor:pointer;">
❮
</button>

<button onclick="nextSlide()"
style="position:absolute;right:40px;top:50%;transform:translateY(-50%);font-size:28px;padding:12px 18px;border:none;border-radius:50%;background:white;color:black;cursor:pointer;">
❯
</button>

</div>

`;

}

function nextSlide(){

current++;

if(current>=slides.length){

current=0;

}

loadSlider();

}

function prevSlide(){

current--;

if(current<0){

current=slides.length-1;

}

loadSlider();

}

loadSlider();

setInterval(nextSlide,5000);
