<?php
// Fills the demo store: English + Arabic store views, products, home page, shipping, COD.
use Magento\Framework\App\Bootstrap;
require '/var/www/html/app/bootstrap.php';
$om = Bootstrap::create(BP, $_SERVER)->getObjectManager();
$om->get(\Magento\Framework\App\State::class)->setAreaCode('adminhtml');
$om->get(\Magento\Framework\Registry::class)->register('isSecureArea', true);
$data = json_decode(file_get_contents('/seed/products.json'), true);

$sm = $om->get(\Magento\Store\Model\StoreManagerInterface::class);
$group = $om->create(\Magento\Store\Model\Group::class)->load(1)->setName('Bayt'); $group->save();
$en = $om->create(\Magento\Store\Model\Store::class)->load('default', 'code');
$en->setName('English')->setSortOrder(1)->save();
$ar = $om->create(\Magento\Store\Model\Store::class)->load('arabic', 'code');
if (!$ar->getId()) $ar->setCode('arabic')->setWebsiteId(1)->setGroupId(1)->setName('العربية')->setSortOrder(2)->setIsActive(1)->save();
$sm->reinitStores();
$cfg = $om->get(\Magento\Framework\App\Config\Storage\WriterInterface::class);
foreach (['payment/cashondelivery/active'=>1,'payment/checkmo/active'=>0,'carriers/flatrate/price'=>60,'carriers/flatrate/type'=>'O','carriers/flatrate/title'=>'Home delivery','carriers/flatrate/name'=>'2-4 days','general/country/default'=>'EG','general/country/allow'=>'EG','cms/wysiwyg/enabled'=>'hidden','design/head/default_title'=>'Bayt','wishlist/general/active'=>1,'catalog/seo/product_use_categories'=>0] as $k=>$v) $cfg->save($k, $v);
foreach (['general/locale/code'=>'ar_EG','carriers/flatrate/title'=>'توصيل للمنزل','carriers/flatrate/name'=>'من 2 إلى 4 أيام','payment/cashondelivery/title'=>'الدفع عند الاستلام'] as $k=>$v) $cfg->save($k, $v, 'stores', $ar->getId());
$om->get(\Magento\Framework\App\Config\ReinitableConfigInterface::class)->reinit();

$sm->setCurrentStore(0);
$cats = [];
foreach ($data['categories'] as $i => [$key, $n, $na]) {
    $c = $om->create(\Magento\Catalog\Model\Category::class)->getCollection()->addAttributeToFilter('url_key', $key)->getFirstItem();
    if (!$c->getId()) {
        $c = $om->create(\Magento\Catalog\Model\Category::class);
        $c->setStoreId(0)->setName($n)->setUrlKey($key)->setIsActive(true)->setIncludeInMenu(true)->setIsAnchor(1)->setPosition($i + 1)->setParentId(2)->setPath('1/2')->save();
        $t = $om->create(\Magento\Catalog\Model\Category::class)->setStoreId($ar->getId())->load($c->getId());
        $t->setName($na); $t->getResource()->saveAttribute($t, 'name');
    }
    $cats[$key] = $c->getId();
}
$repo = $om->get(\Magento\Catalog\Api\ProductRepositoryInterface::class);
$action = $om->get(\Magento\Catalog\Model\Product\Action::class);
foreach ($data['products'] as [$id, $cat, $n, $na, $price, $sale, $d, $da]) {
    $sku = "BAYT-$id";
    try { $repo->get($sku); continue; } catch (\Magento\Framework\Exception\NoSuchEntityException $e) {}
    $p = $om->create(\Magento\Catalog\Model\Product::class);
    $p->setStoreId(0)->setTypeId('simple')->setAttributeSetId(4)->setWebsiteIds([1])->setSku($sku)->setName($n)->setPrice($price)
      ->setUrlKey(strtolower(str_replace(' ', '-', $n)))->setStatus(1)->setVisibility(4)->setWeight(1)->setTaxClassId(0)
      ->setCategoryIds([$cats[$cat]])->setDescription("<p>$d</p>")->setShortDescription("<p>$d</p>")
      ->setStockData(['use_config_manage_stock'=>1,'qty'=>$id == 105 ? 0 : 40,'is_in_stock'=>$id == 105 ? 0 : 1]);
    if ($sale) $p->setSpecialPrice($sale);
    for ($k = 2; $k >= 0; $k--) { $f = "/seed/img/$id-$k.png"; if (is_file($f)) {
        $dst = BP . "/pub/media/import-$id-$k.png"; copy($f, $dst);
        $p->addImageToMediaGallery($dst, $k == 0 ? ['image', 'small_image', 'thumbnail'] : [], true, false); } }
    $p->save();
    $action->updateAttributes([$p->getId()], ['name'=>$na,'description'=>"<p>$da</p>",'short_description'=>"<p>$da</p>"], $ar->getId());
    echo "$sku ";
}
@mkdir(BP . '/pub/media/wysiwyg', 0775, true);
copy('/seed/img/hero.png', BP . '/pub/media/wysiwyg/hero.png');
$hero = fn($l, $h, $s, $b) => '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:24px;background:#f3f1ec;border-radius:16px;padding:40px 48px;overflow:hidden"><div style="flex:1 1 300px"><p style="font-size:clamp(2rem,4.2vw,3.4rem);line-height:1.15;font-weight:600;letter-spacing:-.02em;margin:0 0 16px;color:#1c1b19">' . $h . '</p><p style="font-size:1.05rem;margin:0 0 28px;color:#57534c;max-width:34ch">' . $s . '</p><a href="/' . $l . '/category/living" style="display:inline-block;background:#1c1b19;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:500">' . $b . '</a></div><div style="flex:1.5 1 340px"><img src="{{media url=wysiwyg/hero.png}}" alt="" width="1300" height="800" style="width:100%;height:auto"></div></div>';
foreach ([[$en, $hero('en', 'Calm pieces for every room', 'Furniture, kitchen and tech picked to last, delivered to your door.', 'Shop living room')], [$ar, $hero('ar', 'قطع هادية لكل ركن في بيتك', 'أثاث وأدوات مطبخ وأجهزة مختارة تعيش معاك، وتوصلك لحد الباب.', 'تسوّق غرفة المعيشة')]] as [$st, $html]) {
    $id = 'home-' . $st->getCode();
    $pg = $om->create(\Magento\Cms\Model\Page::class)->load($id, 'identifier');
    $pg->setIdentifier($id)->setTitle('Bayt')->setContent($html)->setIsActive(1)->setPageLayout('1column')->setStores([$st->getId()])->save();
    $cfg->save('web/default/cms_home_page', $id, 'stores', $st->getId());
}
echo "\nseeded\n";
