/**
 * Started 11/20/26 and finished 11/23/26
 * This is Satoru Gojo from Jujutsu Kaisen
 * I changed the color to greyscale just because I thought it looked cool (and because my sister is so annoyingly convincing sometimes lol)
 * Reference from pinterest 
 * The way I use a tool: I use it, and then fix everything by hand
 * Tool? Yep
 * Did you call the ref stupid 7 times? Yep. 
*/

size(500, 600);
background(41, 41, 41);//Stuff
translate(-17,0);//More stuff

//{
    pushMatrix();
        scale(1.10);
        translate(-2, -71);
        rotate(radians(1.83));
        //Neck
        beginShape();
            fill(196, 196, 196);
            vertex(407,308);
            bezierVertex(389,327,368,332,355,363);
            bezierVertex(359,383,359,391,362,400);
            bezierVertex(361,412,356,422,356,429);
            bezierVertex(336,413,294,406,217,403);
            bezierVertex(217,403,214,366,211,360);
            bezierVertex(221,342,223,343,224,339);
            bezierVertex(254,335,269,338,287,355);
            bezierVertex(348,331,386,319,401,313);
        endShape();
        
        //Base shadow on his neck
        beginShape();
            noStroke();
            fill(133, 133, 133);
            vertex(400,314);
            bezierVertex(377,330,364,344,354,363);
            bezierVertex(360,396,363,401,360,409);
            bezierVertex(355,426,355,428,355,428);
            bezierVertex(338,416,301,409,301,409);
            vertex(288,390);
            bezierVertex(286,393,286,403,292,408);
            vertex(283,408);
            bezierVertex(271,384,264,364,252,350);
            bezierVertex(243,349,229,351,229,356);
            bezierVertex(228,364,227,373,229,400);
            bezierVertex(228,403,219,404,215,402);
            bezierVertex(213,354,219,343,222,342);
            bezierVertex(254,335,256,336,288,350);
            vertex(288,350);
            vertex(399,313);
        endShape();
        
        //Lighter shadow
        beginShape();
            fill(186, 186, 186);
            vertex(361,349);
            vertex(354,362);
            vertex(362,400);
            vertex(355,427);
            bezierVertex(338,416,323,413,316,412);
            bezierVertex(304,389,297,390,329,372);
            bezierVertex(337,368,355,354,370,339);
        endShape();
        
        //Darkest shadow on his neck
        beginShape();
            fill(82, 82, 82);
            vertex(227,344);
            vertex(239,351);
            vertex(252,344);
            bezierVertex(259,349,282,404,282,404);
            bezierVertex(270,367,266,353,266,353);
            bezierVertex(290,364,307,368,307,368);
            bezierVertex(295,357,295,357,295,357);
            bezierVertex(317,352,332,342,384,320);
            bezierVertex(337,337,334,336,294,354);
            bezierVertex(285,356,262,341,250,335);
            bezierVertex(245,345,229,344,229,344);
        endShape();
        
        //Shadow on his neck
        beginShape();
            fill(133, 133, 133);
            vertex(262,404);
            vertex(252,389);
            vertex(254,404);
            vertex(263,405);
        endShape();
        
        //Lighting on the neck
        beginShape();
            fill(247, 247, 247);
            vertex(399,314);
            bezierVertex(376,333,359,347,354,364);
            bezierVertex(361,402,362,402,361,404);
            bezierVertex(356,428,356,428,355,429);
            vertex(346,422);
            bezierVertex(365,401,336,384,345,374);
            vertex(353,362);
            vertex(338,379);
            bezierVertex(350,359,355,345,370,333);
            bezierVertex(381,324,398,313,402,311);
            bezierVertex(399,314,399,314,399,314);
        endShape();
        
        //Base of the face
        pushMatrix();
            scale(1.53);
            translate(-47, -58);
            beginShape();
                fill(196, 196, 196);
                stroke(0, 0, 0);
                strokeWeight(0.54);
                vertex(184, 250);
                bezierVertex(256, 173, 260, 170, 265, 191);
                //Nose
                vertex(268, 194);
                bezierVertex(271, 196, 286, 197, 294, 196);
                bezierVertex(298, 203, 284, 214, 298, 220);
                //Mouth
                vertex(296, 227);
                vertex(301, 232);
                bezierVertex(300, 243, 301, 239, 306, 245);
                //Chin
                bezierVertex(311, 249, 314, 252, 316, 253);
                bezierVertex(316, 261, 311, 262, 295, 268);
                //Jaw
                bezierVertex(259, 279, 260, 281, 235, 290);
                bezierVertex(223, 284, 219, 281, 211, 278);
                //Ear
                bezierVertex(207, 290, 196, 281, 185, 281);
                bezierVertex(180, 280, 172, 279, 172, 266);
                bezierVertex(174, 254, 171, 251, 191, 254);
            endShape();
        popMatrix();
        
        //Shadow under his mouth
        beginShape();
            fill(158, 158, 158);
            noStroke();
            vertex(387,266);
            bezierVertex(382,268,379,273,376,278);
            bezierVertex(381,275,383,274,387,275);
            bezierVertex(389,266,389,266,389,266);
        endShape();
        
        //Lighting on the face
        beginShape();
            fill(247, 247, 247);
            vertex(344,210);
            bezierVertex(361,212,369,212,378,212);
            bezierVertex(379,215,378,219,374,230);
            bezierVertex(373,237,374,244,383,247);
            bezierVertex(381,257,381,259,388,266);
            bezierVertex(388,278,387,279,393,283);
            bezierVertex(407,296,411,298,411,300);
            bezierVertex(409,307,407,309,402,312);
            bezierVertex(379,321,345,333,339,334);
            bezierVertex(366,321,416,307,399,298);
            bezierVertex(391,292,381,283,384,275);
            bezierVertex(385,268,381,262,377,258);
            bezierVertex(380,249,374,247,368,240);
            bezierVertex(373,224,375,215,362,216);
            bezierVertex(349,216,341,213,342,211);
            bezierVertex(345,209,345,209,345,209);
        endShape();
        
        //Little triangle thing under his blindfold
        beginShape();
            vertex(327,243);
            vertex(326,260);
            bezierVertex(316,257,303,256,294,259);
            bezierVertex(314,251,326,244,326,244);
        endShape();
        
        //Shading on his jaw
        beginShape();
            fill(140, 140, 140);
            vertex(250,335);
            bezierVertex(283,352,287,354,289,354);
            bezierVertex(309,347,326,339,326,339);
            bezierVertex(288,351,288,352,275,344);
            bezierVertex(263,338,249,333,248,333);
            bezierVertex(246,343,240,343,221,342);
            bezierVertex(237,346,243,345,245,344);
            bezierVertex(251,337,251,337,251,337);
        endShape();
        
        //Mouth
        beginShape();
            noFill();
            stroke(0, 0, 0);
            vertex(380,259);
            bezierVertex(378,258,375,261,365,275);
            vertex(361,280);
            vertex(358,282);
        endShape();
        
        //Nose
        beginShape();
            vertex(371,231);
            bezierVertex(368,236,367,241,367,241);
        endShape();
        
        //Shading in the ear
        beginShape();
            noStroke();
            fill(140, 140, 140);
            vertex(247,327);
            bezierVertex(237,324,235,324,233,320);
            bezierVertex(233,316,229,313,223,311);
            bezierVertex(219,307,218,306,208,307);
            bezierVertex(200,306,197,312,201,326);
            bezierVertex(204,318,205,311,207,323);
            bezierVertex(209,330,219,335,227,335);
            bezierVertex(242,329,247,328,247,328);
        endShape();
        
        //Darker shading in the ear
        beginShape();
            fill(77, 77, 77);
            vertex(235,323);
            bezierVertex(239,328,236,331,235,331);
            bezierVertex(245,328,247,328,245,327);
            bezierVertex(240,325,237,324,237,324);
        endShape();
        
        //Darker shading in the ear
        beginShape();
            vertex(224,316);
            vertex(223,311);
            vertex(220,307);
            vertex(211,306);
            bezierVertex(211,315,207,315,223,315);
        endShape();
        
        //Inside his ear 
        beginShape();
            noFill();
            stroke(0, 0, 0);
            vertex(220,307);
            bezierVertex(207,305,199,304,197,314);
            bezierVertex(196,323,196,340,218,337);
        endShape();
        
        //More inside ear stuff
        beginShape();
            vertex(220,308);
            vertex(223,312);
            bezierVertex(226,310,233,314,234,322);
            bezierVertex(236,326,241,323,247,328);
            bezierVertex(240,328,229,337,223,334);
            bezierVertex(208,329,209,319,210,307);
        endShape();
        
        //More ear stuff
        beginShape();
            vertex(223,313);
            bezierVertex(224,319,226,324,228,325);
        endShape();
        
        //Blindfold
        beginShape();
            fill(56, 55, 56);
            strokeWeight(1.08);
            vertex(346,210);
            bezierVertex(338,213,337,215,333,227);
            bezierVertex(329,238,336,241,312,245);
            bezierVertex(294,249,240,266,215,299);
            bezierVertex(180,296,197,327,193,331);
            bezierVertex(196,345,188,343,186,374);
            bezierVertex(181,372,179,373,171,373);
            bezierVertex(169,366,160,359,151,361);
            bezierVertex(153,342,160,268,208,218);
            bezierVertex(254,171,290,162,293,160);
            bezierVertex(304,163,314,173,316,174);
            vertex(323,172);
            bezierVertex(332,189,329,187,334,202);
            vertex(343,210);
        endShape();
        
        //Lighting on the blind fold
        beginShape();
            noStroke();
            fill(71, 71, 71);
            vertex(272,172);
            bezierVertex(250,184,233,196,214,212);
            bezierVertex(203,226,198,233,198,233);
            bezierVertex(215,219,237,201,259,193);
            bezierVertex(246,202,233,215,233,215);
            bezierVertex(250,206,272,192,297,183);
            vertex(287,190);
            bezierVertex(269,201,242,218,229,240);
            bezierVertex(229,240,294,192,322,184);
            bezierVertex(300,175,284,164,270,172);
        endShape();
        
        //Lighting on the blind fold
        beginShape();
            vertex(280,208);
            bezierVertex(255,225,240,239,240,239);
            bezierVertex(258,228,283,216,287,207);
            bezierVertex(283,207,279,208,279,208);
        endShape();
        
        //Lighting on the blind fold
        beginShape();
            vertex(308,208);
            bezierVertex(297,219,277,223,217,271);
            bezierVertex(243,258,263,245,316,214);
            vertex(303,219);
            vertex(307,210);
        endShape();
        
        //Lighting on the blind fold
        beginShape();
            vertex(311,223);
            bezierVertex(294,239,263,252,249,264);
            bezierVertex(285,245,311,234,312,223);
        endShape();
        
        //Lighting on the blind fold
        beginShape();
            vertex(333,201);
            bezierVertex(320,209,313,219,313,217);
            vertex(326,212);
            vertex(321,224);
            bezierVertex(328,220,341,208,345,210);
            bezierVertex(333,202,333,202,333,202);
        endShape();
        
        //Stroke on the blindfold
        beginShape();
            noFill();
            stroke(66, 66, 66);
            vertex(321,171);
            bezierVertex(290,186,262,204,208,256);
        endShape();
        
        //Stroke on the blindfold
        beginShape();
            vertex(280,180);
            bezierVertex(236,205,200,249,200,251);
        endShape();
        
        //Stroke on the blindfold
        beginShape();
            vertex(287,203);
            bezierVertex(239,230,195,288,189,298);
        endShape();
        
        //Lighting on the blind fold by his neck
        beginShape();
            noStroke();
            fill(247, 247, 247);
            vertex(153,360);
            bezierVertex(166,362,171,373,173,373);
            bezierVertex(179,372,186,372,187,374);
            bezierVertex(178,369,176,370,172,372);
            bezierVertex(167,356,161,356,154,358);
        endShape();
        
        //Lighting on the blindFold
        beginShape();
            fill(247, 247, 247);
            noStroke();
            vertex(292,160);
            bezierVertex(277,168,269,174,269,174);
            bezierVertex(280,168,292,170,292,170);
            vertex(285,172);
            vertex(295,172);
            vertex(285,178);
            vertex(299,174);
            vertex(275,181);
            vertex(308,178);
            bezierVertex(294,184,285,191,285,191);
            bezierVertex(303,183,320,183,323,185);
            bezierVertex(317,187,315,187,315,187);
            bezierVertex(322,186,327,190,329,191);
            bezierVertex(319,190,309,190,301,193);
            bezierVertex(313,193,323,197,330,203);
            bezierVertex(331,202,324,208,324,208);
            vertex(334,205);
            vertex(336,206);
            vertex(330,211);
            vertex(338,208);
            vertex(335,214);
            vertex(343,209);
            vertex(333,202);
            bezierVertex(328,180,323,173,322,171);
            vertex(316,174);
            bezierVertex(305,165,297,161,292,160);
        endShape();
        
        //Hair
        beginShape();
            stroke(0, 0, 0);
            fill(247, 247, 247);
            vertex(293,160);
            bezierVertex(294,151,320,130,311,110);
            bezierVertex(312,128,305,140,297,146);
            bezierVertex(305,134,307,121,299,93);
            bezierVertex(300,111,293,124,290,126);
            vertex(286,109);
            bezierVertex(277,104,272,71,259,67);
            bezierVertex(268,84,270,94,264,103);
            bezierVertex(254,84,240,75,221,72);
            bezierVertex(247,85,254,110,252,115);
            bezierVertex(250,94,187,107,188,72);
            bezierVertex(186,81,187,91,194,97);
            bezierVertex(182,86,167,81,156,80);
            bezierVertex(167,86,180,107,179,111);
            bezierVertex(154,110,142,99,136,85);
            bezierVertex(137,108,146,123,152,126);
            bezierVertex(141,114,125,117,119,117);
            bezierVertex(139,118,150,130,149,131);
            bezierVertex(121,133,96,156,77,149);
            bezierVertex(94,164,110,167,127,167);
            bezierVertex(115,175,108,176,97,171);
            bezierVertex(103,177,116,181,120,178);
            bezierVertex(95,181,72,206,53,186);
            bezierVertex(59,204,96,219,97,220);
            bezierVertex(83,223,68,220,62,207);
            bezierVertex(66,219,76,228,89,226);
            bezierVertex(64,231,48,248,45,258);
            bezierVertex(57,249,80,243,85,243);
            bezierVertex(64,252,61,267,61,267);
            bezierVertex(69,255,91,247,92,248);
            bezierVertex(77,269,52,276,41,277);
            bezierVertex(50,294,68,298,85,295);
            bezierVertex(60,301,53,323,53,326);
            bezierVertex(58,316,73,307,90,302);
            bezierVertex(68,318,67,340,64,354);
            bezierVertex(70,336,87,329,89,329);
            bezierVertex(90,341,73,352,74,353);
            bezierVertex(86,347,97,333,99,329);
            bezierVertex(87,347,93,369,97,375);
            bezierVertex(99,356,102,347,113,342);
            bezierVertex(107,346,108,365,110,375);
            bezierVertex(111,360,117,347,128,343);
            bezierVertex(130,350,118,360,117,359);
            bezierVertex(123,357,133,350,135,347);
            bezierVertex(139,354,150,361,153,360);
            bezierVertex(153,319,164,297,164,297);
            bezierVertex(161,316,166,328,166,328);
            bezierVertex(167,293,182,252,206,220);
            bezierVertex(234,188,287,162,293,160);
        endShape();
        
        //Hair by his neck
        beginShape();
            fill(247, 247, 247);
            vertex(185,372);
            bezierVertex(189,379,178,395,178,395);
            bezierVertex(184,388,190,383,190,375);
            bezierVertex(191,385,191,393,191,392);
            bezierVertex(194,384,196,379,196,379);
            bezierVertex(201,391,201,406,203,403);
            bezierVertex(209,400,217,403,217,403);
            bezierVertex(216,390,214,377,214,368);
            bezierVertex(216,380,218,391,227,400);
            bezierVertex(221,387,217,370,217,360);
            bezierVertex(221,373,224,384,236,391);
            bezierVertex(228,382,223,364,222,342);
            bezierVertex(211,342,199,342,193,331);
            bezierVertex(194,342,187,358,186,374);
        endShape();
        
        //Hair by his ear
        beginShape();
            fill(122, 122, 122);
            vertex(224,288);
            bezierVertex(225,296,240,303,240,303);
            bezierVertex(230,300,231,299,231,299);
            bezierVertex(240,304,242,308,243,308);
            bezierVertex(243,308,225,300,218,300);
            bezierVertex(215,299,215,299,223,291);
            bezierVertex(223,289,223,289,223,289);
        endShape();
        
        //Darker hair by his neck
        beginShape();
            noStroke();
            fill(125, 125, 125);
            vertex(201,370);
            bezierVertex(204,394,204,402,205,402);
            bezierVertex(211,399,218,405,217,401);
            bezierVertex(206,315,215,351,206,349);
            bezierVertex(207,353,207,348,205,359);
            bezierVertex(202,373,202,373,202,373);
        endShape();
        
        //Even darker hair by his neck
        beginShape();
            fill(74, 74, 74);
            vertex(188,366);
            vertex(190,376);
            vertex(192,365);
            bezierVertex(196,380,196,380,199,371);
            bezierVertex(201,359,204,377,205,378);
            bezierVertex(208,369,206,345,210,347);
            bezierVertex(214,355,218,364,225,382);
            bezierVertex(232,388,238,393,229,380);
            bezierVertex(223,366,222,342,222,342);
            bezierVertex(205,343,200,338,193,332);
            bezierVertex(193,347,189,359,187,366);
        endShape();
        
        //Darker hair color
        beginShape();
            noStroke();
            fill(148, 148, 148);
            vertex(260,67);
            bezierVertex(278,99,264,112,262,110);
            bezierVertex(256,114,263,127,276,152);
            bezierVertex(259,131,252,116,252,114);
            bezierVertex(255,108,265,100,268,94);
            bezierVertex(266,80,260,68,260,68);
        endShape();
        
        //Darker hair color
        beginShape();
            vertex(223,72);
            bezierVertex(241,87,251,98,252,113);
            bezierVertex(252,113,252,113,256,107);
            vertex(256,107);
            bezierVertex(250,92,242,81,225,72);
        endShape();
        
        //Darker hair color
        beginShape();
            vertex(239,118);
            bezierVertex(232,104,217,102,197,98);
            bezierVertex(217,105,235,110,238,119);
        endShape();
        
        //Darker hair color
        beginShape();
            vertex(209,131);
            bezierVertex(205,121,190,113,177,111);
            vertex(179,109);
            vertex(177,104);
            bezierVertex(185,110,205,116,208,130);
        endShape();
        
        //Darker hair color
        beginShape();
            vertex(209,130);
            bezierVertex(202,111,184,106,171,94);
            bezierVertex(181,108,193,113,204,119);
        endShape();
        
        //Darker hair color
        beginShape();
            vertex(138,102);
            bezierVertex(156,119,163,124,182,126);
            bezierVertex(169,129,156,129,149,123);
        endShape();
        
        //Darker hair color
        beginShape();
            vertex(88,156);
            bezierVertex(128,164,161,146,203,161);
            bezierVertex(194,147,164,133,163,133);
            bezierVertex(163,133,183,136,222,147);
            bezierVertex(228,150,241,162,241,162);
            bezierVertex(226,143,208,136,208,136);
            bezierVertex(233,145,251,166,260,164);
            bezierVertex(245,144,227,121,212,117);
            bezierVertex(244,129,263,147,275,151);
            bezierVertex(278,155,283,161,290,161);
            bezierVertex(258,178,225,196,205,221);
            bezierVertex(191,237,174,272,167,308);
            bezierVertex(166,316,166,327,167,328);
            bezierVertex(162,312,164,306,163,296);
            bezierVertex(149,345,153,360,153,359);
            bezierVertex(146,359,138,353,135,347);
            bezierVertex(130,352,120,358,117,359);
            bezierVertex(129,351,132,344,127,342);
            bezierVertex(120,345,110,355,110,372);
            bezierVertex(107,356,111,339,114,340);
            bezierVertex(105,346,98,352,97,373);
            bezierVertex(90,359,92,345,96,333);
            bezierVertex(100,328,88,342,76,352);
            bezierVertex(85,344,91,333,89,328);
            bezierVertex(80,333,68,339,65,351);
            bezierVertex(68,328,78,307,93,301);
            bezierVertex(71,308,61,312,54,323);
            bezierVertex(61,308,71,301,85,294);
            bezierVertex(63,298,51,290,49,286);
            bezierVertex(41,276,42,278,42,277);
            bezierVertex(58,275,81,267,92,247);
            bezierVertex(75,253,60,265,60,266);
            bezierVertex(76,250,92,242,93,242);
            bezierVertex(90,233,72,234,66,235);
            bezierVertex(83,227,88,225,79,225);
            bezierVertex(66,219,63,209,62,207);
            bezierVertex(71,222,83,224,97,220);
            bezierVertex(78,210,59,196,60,196);
            bezierVertex(85,206,105,210,127,197);
            bezierVertex(134,193,153,181,187,181);
            bezierVertex(172,167,146,162,124,166);
            bezierVertex(112,167,97,162,86,157);
        endShape();
        
        //Even darker color
        beginShape();
            fill(74, 74, 74);
            vertex(261,175);
            bezierVertex(238,171,205,157,197,155);
            bezierVertex(203,161,233,170,243,176);
            bezierVertex(230,175,221,169,221,169);
            bezierVertex(232,177,245,180,252,180);
            bezierVertex(236,190,207,181,207,181);
            bezierVertex(225,184,230,180,230,180);
            bezierVertex(218,182,200,177,195,173);
            bezierVertex(201,183,214,188,227,191);
            bezierVertex(213,194,201,194,200,193);
            bezierVertex(210,196,219,197,226,195);
            bezierVertex(192,200,168,191,138,202);
            bezierVertex(159,198,205,211,207,206);
            bezierVertex(170,208,134,234,96,212);
            bezierVertex(116,225,135,230,141,230);
            bezierVertex(126,233,108,228,102,227);
            bezierVertex(114,231,130,236,146,236);
            bezierVertex(135,246,114,245,114,245);
            bezierVertex(129,247,140,247,153,238);
            bezierVertex(157,234,168,233,168,233);
            bezierVertex(147,231,145,232,145,232);
            bezierVertex(160,231,169,220,202,216);
            bezierVertex(190,234,170,242,153,244);
            bezierVertex(165,249,183,240,187,240);
            bezierVertex(169,254,142,252,129,278);
            bezierVertex(147,268,156,270,157,268);
            bezierVertex(141,289,113,286,78,291);
            bezierVertex(90,295,106,303,134,290);
            bezierVertex(102,307,89,306,66,346);
            bezierVertex(84,328,89,328,89,328);
            bezierVertex(91,333,83,344,76,351);
            bezierVertex(84,347,95,334,95,335);
            bezierVertex(94,342,91,353,92,360);
            bezierVertex(95,373,96,379,97,373);
            bezierVertex(99,356,101,347,112,342);
            bezierVertex(107,353,109,366,110,371);
            bezierVertex(115,350,121,347,129,342);
            bezierVertex(129,349,127,352,118,358);
            bezierVertex(131,357,134,345,136,348);
            bezierVertex(139,355,145,356,153,361);
            bezierVertex(152,338,157,313,162,301);
            bezierVertex(163,320,166,327,166,327);
            bezierVertex(168,294,179,266,187,250);
            bezierVertex(205,220,205,220,232,196);
            bezierVertex(246,184,264,175,264,175);
        endShape();
        
        //Even darker color
        beginShape();
            vertex(146,242);
            bezierVertex(117,249,95,291,57,289);
            bezierVertex(87,279,108,252,143,242);
        endShape();
        
        //Dark spot on the left side of the hair
        beginShape();
            vertex(53,322);
            bezierVertex(72,302,85,298,104,297);
            bezierVertex(85,311,79,322,76,327);
            bezierVertex(84,322,77,330,68,338);
            bezierVertex(70,325,79,311,89,303);
            bezierVertex(79,306,65,313,54,322);
        endShape();
        
        //{
            beginShape();
                noFill();
                stroke(0, 0, 0);
                strokeWeight(0.50);
                vertex(297,145);
                bezierVertex(292,149,290,160,290,160);
            endShape();
            beginShape();
                vertex(290,126);
                bezierVertex(290,138,286,151,289,161);
            endShape();
            beginShape();
                vertex(265,100);
                bezierVertex(257,109,247,112,257,127);
                bezierVertex(261,134,277,158,288,161);
            endShape();
            beginShape();
                vertex(274,89);
                bezierVertex(276,108,282,114,288,161);
            endShape();
            beginShape();
                vertex(287,161);
                bezierVertex(242,152,237,128,212,119);
            endShape();
            beginShape();
                vertex(146,131);
                bezierVertex(163,126,191,130,196,134);
            endShape();
            beginShape();
                vertex(83,197);
                bezierVertex(109,197,144,158,178,160);
            endShape();
            beginShape();
                vertex(179,111);
                bezierVertex(191,114,203,118,210,132);
            endShape();
            beginShape();
                vertex(192,95);
                bezierVertex(199,102,237,105,239,120);
            endShape();
            
            //More hir added
            beginShape();
                noStroke();
                fill(247, 247, 247);
                vertex(278,111);
                bezierVertex(272,101,269,82,251,69);
                bezierVertex(262,83,276,101,276,149);
            endShape();
            beginShape();
                vertex(289,138);
                bezierVertex(288,104,283,89,278,79);
                bezierVertex(283,96,286,119,285,133);
            endShape();
            beginShape();
                vertex(180,106);
                bezierVertex(173,101,156,104,156,104);
                bezierVertex(173,104,186,109,205,119);
            endShape();
            beginShape();
                vertex(127,177);
                bezierVertex(93,177,80,186,77,188);
                bezierVertex(95,183,107,180,108,184);
            endShape();
            
            //Hair strands
            beginShape();
                noFill();
                stroke(255, 255, 255);
                vertex(294,159);
                bezierVertex(307,139,324,133,307,110);
            endShape();
            beginShape();
                vertex(169,130);
                bezierVertex(129,126,97,161,68,142);
            endShape();
            beginShape();
                vertex(190,95);
                bezierVertex(169,80,149,82,149,82);
            endShape();
            beginShape();
                vertex(80,293);
                bezierVertex(55,296,42,288,34,274);
            endShape();
            beginShape();
                vertex(109,343);
                bezierVertex(103,360,114,383,114,383);
            endShape();
            beginShape();
                vertex(195,237);
                bezierVertex(173,261,149,262,130,277);
            endShape();
            beginShape();
                vertex(184,255);
                bezierVertex(148,284,111,294,82,290);
            endShape();
            
            //Darker hair strands
            beginShape();
                stroke(33, 33, 33);
                vertex(218,210);
                bezierVertex(190,211,144,231,117,222);
            endShape();
            beginShape();
                vertex(217,207);
                bezierVertex(201,209,185,214,185,214);
            endShape();
            beginShape();
                vertex(263,176);
                bezierVertex(240,171,211,160,193,155);
            endShape();
            beginShape();
                vertex(176,274);
                bezierVertex(144,290,112,296,100,296);
            endShape();
            beginShape();
                vertex(179,266);
                bezierVertex(153,282,128,285,128,285);
            endShape();
            beginShape();
                vertex(157,311);
                bezierVertex(119,320,95,333,97,372);
            endShape();
            beginShape();
                vertex(156,322);
                bezierVertex(120,331,113,361,113,361);
            endShape();
            beginShape();
                vertex(136,333);
                bezierVertex(134,343,121,357,121,357);
            endShape();
            beginShape();
                vertex(152,353);
                bezierVertex(142,352,136,346,136,346);
            endShape();
            beginShape();
                vertex(104,207);
                bezierVertex(125,207,158,175,208,188);
            endShape();
            beginShape();
                vertex(173,135);
                bezierVertex(227,146,242,173,264,171);
            endShape();
            beginShape();
                vertex(196,340);
                bezierVertex(198,371,187,396,187,396);
            endShape();
            beginShape();
                vertex(210,353);
                bezierVertex(209,376,226,400,226,400);
            endShape();
            beginShape();
                vertex(221,343);
                bezierVertex(221,358,228,387,237,396);
            endShape();
            beginShape();
                vertex(185,375);
                bezierVertex(188,388,175,395,175,395);
            endShape();
            beginShape();
                vertex(223,295);
                bezierVertex(240,302,240,297,240,297);
            endShape();
            beginShape();
                vertex(219,300);
                bezierVertex(237,303,246,312,246,312);
            endShape();
        //}Hair strokes
    popMatrix();
//}Gojo's awesome head
//{
    //Base of the jacket
    beginShape();
        fill(56, 55, 56);
        vertex(141,382);
        bezierVertex(197,368,251,370,252,370);
        bezierVertex(299,373,328,380,361,394);
        bezierVertex(385,402,426,411,481,428);
        bezierVertex(480,446,461,474,437,498);
        bezierVertex(454,513,446,506,464,522);
        bezierVertex(458,533,442,536,457,542);
        bezierVertex(450,548,462,551,467,551);
        bezierVertex(481,558,465,567,495,607);
        bezierVertex(507,616,533,596,100,610);
        bezierVertex(121,592,102,604,132,539);
        bezierVertex(153,488,153,515,148,491);
        bezierVertex(140,471,154,475,165,474);
        bezierVertex(175,475,159,471,148,463);
        bezierVertex(151,453,157,441,157,439);
        bezierVertex(159,424,143,400,145,400);
        bezierVertex(133,388,136,388,142,381);
    endShape();
    
    //Wrinkle to the right on the shirt
    beginShape();
        fill(69, 69, 69);
        noStroke();
        vertex(328,383);
        bezierVertex(302,374,288,374,274,373);
        bezierVertex(301,385,316,400,322,406);
        bezierVertex(305,399,292,401,289,400);
        bezierVertex(310,412,336,421,381,465);
        bezierVertex(415,474,443,480,441,484);
        bezierVertex(438,492,436,497,436,497);
        bezierVertex(450,483,465,465,477,444);
        bezierVertex(481,427,481,427,467,425);
        bezierVertex(429,413,361,395,353,391);
        bezierVertex(330,383,326,383,339,400);
        bezierVertex(357,421,360,422,360,422);
        bezierVertex(341,412,338,412,338,412);
        bezierVertex(373,441,386,460,403,462);
        bezierVertex(441,471,448,462,467,438);
        bezierVertex(446,431,446,431,446,431);
        bezierVertex(430,438,413,442,402,438);
        bezierVertex(402,438,414,432,436,431);
        bezierVertex(449,426,414,424,397,418);
        bezierVertex(351,389,327,381,327,385);
    endShape();
    
    //Wrinkle
    beginShape();
        vertex(227,391);
        bezierVertex(263,408,281,446,317,457);
        bezierVertex(278,445,240,449,229,445);
        bezierVertex(207,436,198,448,160,448);
        bezierVertex(179,444,204,427,204,427);
        bezierVertex(230,435,238,439,253,435);
        bezierVertex(242,410,215,383,211,383);
        bezierVertex(230,393,230,393,230,393);
    endShape();
    
    //Wrinkle
    beginShape();
        vertex(428,497);
        bezierVertex(420,498,415,503,415,503);
        bezierVertex(409,495,396,488,396,488);
        bezierVertex(413,491,419,493,430,496);
    endShape();
    
    //Wrinkle
    beginShape();
        vertex(262,477);
        bezierVertex(324,489,381,502,411,516);
        bezierVertex(367,511,277,487,262,477);
    endShape();
    
    //Wrinkle to the right under the collor of the shirt
    beginShape();
        vertex(453,546);
        bezierVertex(414,529,389,516,389,516);
        bezierVertex(416,534,436,546,436,546);
        bezierVertex(443,546,445,551,462,560);
        bezierVertex(452,545,452,545,452,545);
    endShape();
    
    //Wrinkle in the middle of the shirt
    beginShape();
        vertex(184,486);
        bezierVertex(212,485,244,495,304,509);
        bezierVertex(344,536,391,551,463,570);
        bezierVertex(475,596,474,597,474,597);
        bezierVertex(370,596,364,597,355,595);
        bezierVertex(357,584,333,556,307,537);
        bezierVertex(332,542,375,548,375,548);
        bezierVertex(311,520,301,514,228,524);
        vertex(196,521);
        bezierVertex(221,517,260,512,283,512);
        bezierVertex(283,511,248,500,199,490);
        bezierVertex(181,490,184,486,184,490);
    endShape();
    
    //Wrinkle just above his arm
    beginShape();
        vertex(303,540);
        bezierVertex(283,534,236,531,206,528);
        bezierVertex(186,543,177,556,177,556);
        bezierVertex(183,580,194,596,193,628);
        bezierVertex(193,596,188,575,191,564);
        bezierVertex(191,561,202,582,231,628);
        bezierVertex(216,595,214,566,217,556);
        bezierVertex(217,562,244,586,271,636);
        bezierVertex(254,596,240,571,227,543);
        bezierVertex(253,566,284,597,284,597);
        bezierVertex(272,566,271,551,271,551);
        bezierVertex(287,559,312,576,313,577);
        bezierVertex(303,559,299,546,299,546);
        bezierVertex(304,546,304,546,304,546);
    endShape();
    
    //Small wrinkle to the left botom on the shirt
    beginShape();
        vertex(153,567);
        vertex(144,578);
        vertex(144,597);
        vertex(160,559);
    endShape();
    
    //Shirt color over the wrinkle on the right
    beginShape();
        fill(56, 55, 56);
        vertex(467,437);
        bezierVertex(452,459,444,462,432,466);
        bezierVertex(408,464,392,460,382,451);
        bezierVertex(345,418,338,411,338,411);
        vertex(360,421);
        vertex(339,401);
        bezierVertex(332,391,331,384,338,387);
        bezierVertex(359,396,388,412,397,419);
        bezierVertex(434,425,440,428,439,429);
        bezierVertex(438,431,423,432,403,437);
        bezierVertex(405,440,415,441,434,436);
        bezierVertex(446,431,446,431,446,431);
        vertex(466,437);
    endShape();
    
    //Line seperating the collar from the rest of the shirt
    beginShape();
        stroke(48, 48, 48);
        noFill();
        vertex(167,474);
        bezierVertex(207,474,293,469,381,484);
        bezierVertex(409,487,437,497,437,497);
    endShape();
    
    //Lighting on the right side of his jacket
    beginShape();
        noStroke();
        fill(242, 242, 242);
        vertex(364,394);
        bezierVertex(429,412,481,428,481,428);
        bezierVertex(479,447,463,467,437,498);
        bezierVertex(458,515,464,522,464,522);
        bezierVertex(457,531,452,534,449,538);
        bezierVertex(457,541,457,541,454,546);
        bezierVertex(459,550,463,550,468,551);
        bezierVertex(472,555,473,559,475,573);
        bezierVertex(486,592,489,598,494,607);
        bezierVertex(480,612,468,611,463,597);
        bezierVertex(448,586,422,570,386,554);
        bezierVertex(413,557,446,574,446,568);
        bezierVertex(427,560,427,560,427,560);
        bezierVertex(460,567,463,570,463,569);
        bezierVertex(458,560,460,554,459,554);
        bezierVertex(438,542,420,530,423,532);
        bezierVertex(423,532,449,543,449,543);
        bezierVertex(436,538,455,522,456,523);
        bezierVertex(435,499,435,499,437,504);
        bezierVertex(435,508,425,503,423,501);
        bezierVertex(435,497,436,496,443,486);
        bezierVertex(443,486,428,485,416,470);
        bezierVertex(431,478,435,478,439,474);
        bezierVertex(457,459,478,429,478,429);
        bezierVertex(459,431,420,422,364,396);
    endShape();
    
    //Lighting on the left side of his jacket
    beginShape();
        vertex(175,374);
        bezierVertex(144,380,138,383,137,389);
        bezierVertex(137,393,144,399,150,410);
        bezierVertex(158,437,158,438,154,448);
        bezierVertex(148,465,148,464,151,464);
        bezierVertex(167,473,167,473,163,473);
        bezierVertex(146,476,147,477,146,482);
        bezierVertex(151,503,151,503,146,510);
        bezierVertex(126,548,115,579,109,609);
        bezierVertex(122,601,111,626,137,558);
        bezierVertex(130,587,129,597,130,615);
        vertex(137,610);
        bezierVertex(141,571,160,524,179,513);
        bezierVertex(166,508,155,513,155,513);
        bezierVertex(160,501,179,491,179,491);
        bezierVertex(162,495,159,497,155,496);
        bezierVertex(155,485,161,480,188,473);
        bezierVertex(168,473,168,473,160,466);
        bezierVertex(175,445,178,437,160,412);
        bezierVertex(148,396,160,389,181,388);
        bezierVertex(172,382,163,381,173,375);
    endShape();
    
    //Arm indication 
    beginShape();
        noFill();
        stroke(51, 51, 51);
        vertex(134,575);
        bezierVertex(161,556,182,551,190,551);
        bezierVertex(227,558,258,574,257,572);
    endShape();
//}Gojo's amazing shirt... or whatever it is 
//{
    fill(255, 255, 255);
    textSize(16);
    text("Sariah Ike", 25, 576, 200, 200);
//}//The only thing I know how to do besides using vertexes: Text

//}//The only thing I know how to do besides using vertexes: Text
