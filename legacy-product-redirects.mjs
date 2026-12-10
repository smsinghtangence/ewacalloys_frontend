// Old WordPress product URLs (ewacalloys.com/our_products/...) -> new product pages.
// Source: "Live URL" column of EWAC_Product_Hierarchy.xlsx, matched to Strapi products by name.
// Permanent (308) so search engines move each old page's ranking to its new URL.
// The trailing slash of the old URLs is removed by Next.js before these run, so sources have none.
export const legacyProductRedirects = [
  { source: "/our_products/eutec-chamfertrode-2", destination: "/products/maintenance-and-repair-products/ewac-gougetro" }, // EWAC Gougetro
  { source: "/our_products/cuttrode-2", destination: "/products/maintenance-and-repair-products/ewac-piercetro" }, // EWAC Piercetro
  { source: "/our_products/hand-o-matic-2", destination: "/products/maintenance-and-repair-products/ewacweld" }, // Ewacweld
  { source: "/our_products/cpem-021-2", destination: "/products/maintenance-and-repair-products/cpem-021" }, // CPEM 021
  { source: "/our_products/xuper-660-nh-3", destination: "/products/maintenance-and-repair-products/wunder-120-hz" }, // Wunder 120 HZ
  { source: "/our_products/eutectrode-670-2", destination: "/products/maintenance-and-repair-products/ewactro-st-140" }, // Ewactro ST 140
  { source: "/our_products/eutectrode-680-2", destination: "/products/maintenance-and-repair-products/ewactro-st-160" }, // Ewactro ST 160
  { source: "/our_products/xuper-680-s-3", destination: "/products/maintenance-and-repair-products/wunder-160-t" }, // Wunder 160 T
  { source: "/our_products/xuper-680-cgs-3", destination: "/products/maintenance-and-repair-products/wunder-160" }, // Wunder 160
  { source: "/our_products/xhd-2222-3", destination: "/products/maintenance-and-repair-products/ehdp-rod-d2" }, // EHDP Rod D2
  { source: "/our_products/ewac-te-101-2", destination: "/products/maintenance-and-repair-products/ewac-te-101" }, // EWAC TE 101
  { source: "/our_products/cpet-072-2", destination: "/products/maintenance-and-repair-products/cpet-072" }, // CPET 072
  { source: "/our_products/pyrocarb-077-2", destination: "/products/maintenance-and-repair-products/pyrocarb-077" }, // PyroCarb 077
  { source: "/our_products/vancarb-078-3", destination: "/products/maintenance-and-repair-products/vancarb-078" }, // VanCarb 078
  { source: "/our_products/chromcarb-n-6006-2", destination: "/products/maintenance-and-repair-products/ewacslide-12" }, // Ewacslide 12
  { source: "/our_products/eutectrode-6450-2", destination: "/products/maintenance-and-repair-products/ewactro-bu-100" }, // Ewactro BU 100
  { source: "/our_products/tribotuf-6517-3", destination: "/products/maintenance-and-repair-products/tribotuf-6517" }, // TriboTuf 6517
  { source: "/our_products/xhd-abratec-n6710-3", destination: "/products/maintenance-and-repair-products/ehdp-20" }, // EHDP 20
  { source: "/our_products/xhd-abratec-n6715-3", destination: "/products/maintenance-and-repair-products/ehdp-30" }, // EHDP 30
  { source: "/our_products/eutectrode-6800-2", destination: "/products/maintenance-and-repair-products/ewactro-hf-79" }, // Ewactro HF 79
  { source: "/our_products/eutecdur-n-9060-2", destination: "/products/maintenance-and-repair-products/ewactro-120-d" }, // Ewactro 120 D
  { source: "/our_products/eutecdur-9080-2", destination: "/products/maintenance-and-repair-products/ewactro-160-d" }, // Ewactro 160 D
  { source: "/our_products/eutecdur-n-9120-2", destination: "/products/maintenance-and-repair-products/ewactro-40-d" }, // Ewactro 40 D
  { source: "/our_products/nanocarb-110-2", destination: "/products/maintenance-and-repair-products/nanocarb-110" }, // NanoCarb 110
  { source: "/our_products/ewac-cob-6-2", destination: "/products/maintenance-and-repair-products/ewac-cob-6" }, // EWAC COB 6
  { source: "/our_products/ewac-cob-21-2", destination: "/products/maintenance-and-repair-products/ewac-cob-21" }, // EWAC COB 21
  { source: "/our_products/eutectrode-300-2", destination: "/products/maintenance-and-repair-products/ewactro-cu-600" }, // Ewactro CU 600
  { source: "/our_products/xuper-bronzotrode-079-2", destination: "/products/maintenance-and-repair-products/wunder-bronze-158" }, // Wunder Bronze 158
  { source: "/our_products/xhd-2800-3", destination: "/products/maintenance-and-repair-products/ehdp-5600" }, // EHDP 5600
  { source: "/our_products/eutectrode-2101-e-2", destination: "/products/maintenance-and-repair-products/ewactro-al-2" }, // Ewactro AL 2
  { source: "/our_products/eutectrode-2-2", destination: "/products/maintenance-and-repair-products/ewactro-hf-4" }, // Ewactro HF 4
  { source: "/our_products/eutectrode-2b-2", destination: "/products/maintenance-and-repair-products/ewactro-bu-4" }, // Ewactro BU 4
  { source: "/our_products/tooltectic-6hss-3", destination: "/products/maintenance-and-repair-products/ewac-hss-electro" }, // EWAC HSS Electro
  { source: "/our_products/ewac-o-510-2", destination: "/products/maintenance-and-repair-products/ewac-o-510" }, // EWAC O 510
  { source: "/our_products/ewac-o-521-2", destination: "/products/maintenance-and-repair-products/ewac-o-521" }, // EWAC O 521
  { source: "/our_products/ewac-o-52b-2", destination: "/products/maintenance-and-repair-products/ewac-o-52b" }, // EWAC O 52B
  { source: "/our_products/ewac-o-540-2", destination: "/products/maintenance-and-repair-products/ewac-o-540" }, // EWAC O 540
  { source: "/our_products/ewac-oa-564-2", destination: "/products/maintenance-and-repair-products/ewac-o-564" }, // EWAC O 564
  { source: "/our_products/ewac-o-570-2", destination: "/products/maintenance-and-repair-products/ewac-o-570" }, // EWAC O 570
  { source: "/our_products/ewac-o-630-2", destination: "/products/maintenance-and-repair-products/ewac-o-630" }, // EWAC O 630
  { source: "/our_products/ewac-o-606-2", destination: "/products/maintenance-and-repair-products/ewac-o-606" }, // EWAC O 606
  { source: "/our_products/ewac-o-512-2", destination: "/products/maintenance-and-repair-products/ewac-o-512" }, // EWAC O 512
  { source: "/our_products/ewac-o-517-2", destination: "/products/maintenance-and-repair-products/ewac-o-517" }, // EWAC O 517
  { source: "/our_products/oa-511-2", destination: "/products/maintenance-and-repair-products/ewac-o-511" }, // EWAC O 511
  { source: "/our_products/oa-562-2", destination: "/products/maintenance-and-repair-products/ewac-o-562" }, // EWAC O 562
  { source: "/our_products/oa-566-2", destination: "/products/maintenance-and-repair-products/ewac-o-566" }, // EWAC O 566
  { source: "/our_products/ewac-o-600-2", destination: "/products/maintenance-and-repair-products/ewac-o-600" }, // EWAC O 600
  { source: "/our_products/oa-601-2", destination: "/products/maintenance-and-repair-products/ewac-o-601" }, // EWAC O 601
  { source: "/our_products/oa-688-2", destination: "/products/maintenance-and-repair-products/ewac-o-176" }, // EWAC O 176
  { source: "/our_products/oa-2110-2", destination: "/products/maintenance-and-repair-products/ewac-o-a20" }, // EWAC O A20
  { source: "/our_products/oa-3205-2", destination: "/products/maintenance-and-repair-products/ewac-o-10" }, // EWAC O 10
  { source: "/our_products/oa-3302-2", destination: "/products/maintenance-and-repair-products/ewac-o-4" }, // EWAC O 4
  { source: "/our_products/oa-3952-2", destination: "/products/maintenance-and-repair-products/ewac-o-104" }, // EWAC O 104
  { source: "/our_products/oa-4415-2", destination: "/products/maintenance-and-repair-products/ewac-o-30" }, // EWAC O 30
  { source: "/our_products/oa-4601-2", destination: "/products/maintenance-and-repair-products/ewac-o-2" }, // EWAC O 2
  { source: "/our_products/oa-4625-2", destination: "/products/maintenance-and-repair-products/ewac-o-50" }, // EWAC O 50
  { source: "/our_products/oa-4907-2", destination: "/products/maintenance-and-repair-products/ewac-o-14" }, // EWAC O 14
  { source: "/our_products/ewac-g-571-d-2", destination: "/products/maintenance-and-repair-products/ewac-g-571-d" }, // EWAC G-571 D
  { source: "/our_products/wunder-90-fc-previously-known-as-wunder-45-wfc", destination: "/products/maintenance-and-repair-products/wunder-90-fc" }, // Wunder 90 FC
  { source: "/our_products/eutecrod-1601-2", destination: "/products/maintenance-and-repair-products/ewacstik-s2" }, // Ewacstik S2
  { source: "/our_products/eutecrod-1805-2", destination: "/products/maintenance-and-repair-products/ewacstik-e10" }, // Ewacstik E10
  { source: "/our_products/eutecrod-1801-2", destination: "/products/maintenance-and-repair-products/ewacstik-e2" }, // Ewacstik E2
  { source: "/our_products/eutecrod-190-2", destination: "/products/maintenance-and-repair-products/ewacstik-180" }, // Ewacstik 180
  { source: "/our_products/xuper-185-xfc-2", destination: "/products/maintenance-and-repair-products/wunder-170-fc" }, // Wunder 170 FC
  { source: "/our_products/xuper-dril-tec-8800-2", destination: "/products/maintenance-and-repair-products/wunder-tungdrill-99" }, // Wunder Tungdrill 99
  { source: "/our_products/eutec-tinweld-1", destination: "/products/maintenance-and-repair-products/ewacsn-2" }, // Ewacsn 2
  { source: "/our_products/eutecrod-157-2", destination: "/products/maintenance-and-repair-products/ewacstik-114-s" }, // Ewacstik 114 S
  { source: "/our_products/ewac-1001-eb-2", destination: "/products/maintenance-and-repair-products/ewac-1001-eb" }, // EWAC 1001 EB
  { source: "/our_products/mecatec-express-2", destination: "/products/maintenance-and-repair-products/polypaste-quik" }, // Polypaste Quik
  { source: "/our_products/mecatec-1-p-2", destination: "/products/maintenance-and-repair-products/polypaste-c" }, // Polypaste C
  { source: "/our_products/mecatec-2-2", destination: "/products/maintenance-and-repair-products/polypaste-af" }, // Polypaste AF
  { source: "/our_products/mecatec-3-p-2", destination: "/products/maintenance-and-repair-products/polypaste-ap" }, // Polypaste AP
  { source: "/our_products/mecatec-10-2", destination: "/products/maintenance-and-repair-products/polypaste-r" }, // Polypaste R
  { source: "/our_products/mecatec-51-ht-2", destination: "/products/maintenance-and-repair-products/polypaste-h" }, // Polypaste H
  { source: "/our_products/cp-mecatec-53-bl-2", destination: "/products/maintenance-and-repair-products/polypaste-cb" }, // Polypaste CB
  { source: "/our_products/zuperfab-6013-2", destination: "/products/fabrication/zupermig-71t1" }, // ZuperMig 71T1
  { source: "/our_products/zuperfab-7018", destination: "/products/fabrication/zuperfab-7018" }, // Zuperfab 7018
  { source: "/our_products/zuperfab-6013", destination: "/products/fabrication/zuperfab-6013" }, // Zuperfab 6013
  { source: "/our_products/zuperfab-e308-16-ac-dc", destination: "/products/fabrication/zuperfab-e308-16" }, // ZuperFab E308-16
  { source: "/our_products/zuperfab-e308l-16-ac-dc", destination: "/products/fabrication/zuperfab-e308l-16" }, // ZuperFab E308L-16
  { source: "/our_products/zuperfab-e309-16-ac-dc", destination: "/products/fabrication/zuperfab-e309-16" }, // ZuperFab E309 – 16
  { source: "/our_products/zuperfab-e309l-16-ac-dc", destination: "/products/fabrication/zuperfab-e309l-16" }, // ZuperFab E309L -16
  { source: "/our_products/zuperfab-e309mo-16-ac-dc", destination: "/products/fabrication/zuperfab-e309mo-16" }, // ZuperFab E309Mo-16
  { source: "/our_products/zuperfab-e310-16", destination: "/products/fabrication/zuperfab-e310-16" }, // ZUPERFAB E310 – 16
  { source: "/our_products/zuperfab-e316-16-ac-dc", destination: "/products/fabrication/zuperfab-e316-16" }, // ZuperFab E316 – 16
  { source: "/our_products/zuperfab-e316l-16-ac-dc", destination: "/products/fabrication/zuperfab-e316l-16" }, // ZuperFab E316L – 16
  { source: "/our_products/zuperfab-e347-16-ac-dc", destination: "/products/fabrication/zuperfab-e347-16" }, // Zuperfab E347 – 16
  { source: "/our_products/ewac-e309-lt1", destination: "/products/fabrication/ewac-e309-lt1" }, // EWAC E309 LT1
  { source: "/our_products/ewac-e308-lt1-2", destination: "/products/fabrication/ewac-e308-lt1" }, // EWAC E308 LT1
  { source: "/our_products/cpgw-068-2", destination: "/products/fabrication/cpgw-068" }, // CPGW 068
  { source: "/our_products/ernicrmo-4-2", destination: "/products/fabrication/ernicrmo-4" }, // ERNiCrMo - 4
  { source: "/our_products/ernicrmo-10-bare-wire", destination: "/products/fabrication/ernicrmo-10-bare-wire" }, // ERNiCrMo - 10 Bare Wire
  { source: "/our_products/ernicrmo-14-bare-wire", destination: "/products/fabrication/ernicrmo-14-bare-wire" }, // ERNiCrMo - 14 Bare Wire
  { source: "/our_products/zdp-952-2", destination: "/products/wear-liners-and-components/zdp-952" }, // ZDP 952
  { source: "/our_products/zdp-666-2", destination: "/products/wear-liners-and-components/zdp-666" }, // ZDP 666
  { source: "/our_products/zdp-601-2", destination: "/products/wear-liners-and-components/zdp-601" }, // ZDP 601
  { source: "/our_products/edp-600", destination: "/products/wear-liners-and-components/edp-600" }, // EDP 600
  { source: "/our_products/edp-560", destination: "/products/wear-liners-and-components/edp-560" }, // EDP 560
  { source: "/our_products/edp-550", destination: "/products/wear-liners-and-components/edp-550" }, // EDP 550
  { source: "/our_products/tenaplate-2", destination: "/products/wear-liners-and-components/tenaplate" }, // TenaPlate
  { source: "/our_products/securaplate-2", destination: "/products/wear-liners-and-components/securaplate" }, // SecuraPlate
  { source: "/our_products/edp-700", destination: "/products/wear-liners-and-components/edp-700" }, // EDP 700
  { source: "/our_products/sswp-400", destination: "/products/wear-liners-and-components/sswp-400" }, // SSWP 400
  { source: "/our_products/sswp-500", destination: "/products/wear-liners-and-components/sswp-500" }, // SSWP 500
  { source: "/our_products/tungsten-carbide-plates", destination: "/products/wear-liners-and-components/tungsten-carbide-plates" }, // Tungsten Carbide Plates
  { source: "/our_products/hardglide-2", destination: "/products/wear-liners-and-components/hardglide" }, // HardGlide
  { source: "/our_products/bi-metallic-plates", destination: "/products/wear-liners-and-components/bi-metallic-plates" }, // Bi-Metallic Plates
  { source: "/our_products/cera-glide-90cera-glide-90", destination: "/products/ceramic-liners-and-components/cera-glide-90" }, // Cera Glide 90
  { source: "/our_products/zupermat-plccera-glide-90", destination: "/products/ceramic-liners-and-components/zupermat-plc" }, // Zupermat PLC
  { source: "/our_products/zupermat-rbccera-glide-90", destination: "/products/ceramic-liners-and-components/zupermat-rbc" }, // Zupermat RBC
  { source: "/our_products/zupermat-rmscera-glide-90", destination: "/products/ceramic-liners-and-components/zupermat-rms" }, // Zupermat RMS
  { source: "/our_products/cera-glide-clccera-glide-90", destination: "/products/ceramic-liners-and-components/cera-glide-clc" }, // Cera Glide CLC
  { source: "/our_products/300-mig", destination: "/products/welding-equipment/ewac-300-mig" }, // EWAC 300 MIG
  { source: "/our_products/400-mig", destination: "/products/welding-equipment/ewac-400-mig" }, // EWAC 400 MIG
  { source: "/our_products/500-mig", destination: "/products/welding-equipment/ewac-500-mig" }, // EWAC 500 MIG
];
