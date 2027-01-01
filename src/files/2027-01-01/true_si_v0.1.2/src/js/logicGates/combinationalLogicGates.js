// combinationalLogicGates.js

// node_017_tau_con_mi_ci.js

// Node 17: tau_con_mi_ci
function node_017_tau_con_mi_ci(a, b)
{
    // 1. Power | 2. Ground | 3. Left Wire | 4. Right Wire
    if (TAU(a, b) == 1 && CON(a, b) == 0 && MI(a, b) == 1 && CI(a, b) == 1)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N017(a, b)
{
    return node_017_tau_con_mi_ci(a, b);
}

//----//

// node_018_rp_lc_xnor_xor.js

// Node 18: Intersection of Vertical Orange (RP/LC) and Horizontal Cyan (XNOR/XOR)
function node_018_rp_lc_xnor_xor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // RP is grounded by RC (Mirror Wire true void). XNOR is grounded by XOR (Tension Wire opposite).
    if (RP(a, b) == 1 && XNOR(a, b) == 1 && RC(a, b) == 0 && XOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N018(a, b)
{
    return node_018_rp_lc_xnor_xor(a, b);
}

//----//

// node_019_tau_con_cni_mni.js

// Node 19: Intersection of Vertical Cyan (Tautology/Contradiction) and Horizontal Pink (CNI/MNI)
function node_019_tau_con_cni_mni(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (TAU(a, b) == 1 && CNI(a, b) == 1 && CON(a, b) == 0 && CI(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N019(a, b)
{
    return node_019_tau_con_cni_mni(a, b);
}

//----//

// node_020_lp_rc_xor_xnor.js

// Node 20: Intersection of Vertical Orange (LP/RC) and Horizontal Cyan (XOR/XNOR)
function node_020_lp_rc_xor_xnor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // LP is grounded by LC. RC is grounded by RP. XOR is grounded by XNOR (Tension).
    if (LP(a, b) == 1 && RC(a, b) == 1 && XOR(a, b) == 1 && LC(a, b) == 0 && RP(a, b) == 0 && XNOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N020(a, b)
{
    return node_020_lp_rc_xor_xnor(a, b);
}

//----//

// node_021_tau_con_and_nor.js

// Node 21: Intersection of Vertical Cyan (Tautology/Contradiction) and Horizontal Green (AND/NOR)
function node_021_tau_con_and_nor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // TAU is grounded by CON (Prime Meridian true void). AND is grounded by NOR (Tension Wire opposite).
    if (TAU(a, b) == 1 && AND(a, b) == 1 && CON(a, b) == 0 && NOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N021(a, b)
{
    return node_021_tau_con_and_nor(a, b);
}

//----//

// node_022_ci_cni_nor_and.js

// Node 22: Intersection of Diagonal Pink (CI/CNI) and Horizontal Green (AND/NOR)
function node_022_ci_cni_nor_and(a, b)
{
    // 1. Horizontal Source | 2. Diagonal Source | 3. Horizontal Ground | 4. Diagonal Ground
    if (NOR(a, b) == 1 && CI(a, b) == 1 && AND(a, b) == 0 && CNI(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N022(a, b)
{
    return node_022_ci_cni_nor_and(a, b);
}

//----//

// node_023_ci_mni_nor_and.js

// Node 23: Intersection of Vertical Pink (CI/MNI) and Horizontal Green (AND/NOR)
function node_023_ci_mni_nor_and(a, b)
{
    // 1. Horizontal Source | 2. Vertical Source | 3. Horizontal Ground | 4. Vertical Ground
    if (NOR(a, b) == 1 && CI(a, b) == 1 && AND(a, b) == 0 && MNI(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N023(a, b)
{
    return node_023_ci_mni_nor_and(a, b);
}

//----//

// node_024_nor_nand_rp_lp.js

// Node 24: Intersection of Vertical Green (NOR/NAND) and Horizontal Orange (RP/LP)
function node_024_nor_nand_rp_lp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (NOR(a, b) == 1 && RP(a, b) == 1 && NAND(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N024(a, b)
{
    return node_024_nor_nand_rp_lp(a, b);
}

//----//

// node_025_nor_nand_rp_rc.js

// Node 25: Intersection of Vertical Green (NOR/NAND) and Diagonal Orange (RP/RC)
function node_025_nor_nand_rp_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // NOR is grounded by OR (Mirror Wire). RP is grounded by RC (Tension Wire).
    if (NOR(a, b) == 1 && RP(a, b) == 1 && OR(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N025(a, b)
{
    return node_025_nor_nand_rp_rc(a, b);
}

//----//

// node_026_nand_nor_xnor_xor.js

// Node 26: Intersection of Vertical Green (NOR/NAND) and Horizontal Cyan (XNOR/XOR)
function node_026_nand_nor_xnor_xor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // NAND is grounded by AND (Mirror Wire true void). XNOR is grounded by XOR (Tension Wire opposite).
    if (NAND(a, b) == 1 && XNOR(a, b) == 1 && AND(a, b) == 0 && XOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N026(a, b)
{
    return node_026_nand_nor_xnor_xor(a, b);
}

//----//

// node_027_nor_nand_lp_lc.js

// Node 27: Intersection of Vertical Green (NOR/NAND) and Diagonal Orange (LP/LC)
function node_027_nor_nand_lp_lc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // NOR is grounded by OR (Mirror Wire). LP is grounded by LC (Tension Wire).
    if (NOR(a, b) == 1 && LP(a, b) == 1 && OR(a, b) == 0 && LC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N027(a, b)
{
    return node_027_nor_nand_lp_lc(a, b);
}

//----//

// node_028_nor_nand_lc_rc.js

// Node 28: Intersection of Vertical Green (NOR/NAND) and Horizontal Orange (LC/RC)
function node_028_nor_nand_lc_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // NOR is grounded by OR (Mirror Wire true void). RC is grounded by RP (Mirror Wire true void).
    if (NOR(a, b) == 1 && RC(a, b) == 1 && OR(a, b) == 0 && RP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N028(a, b)
{
    return node_028_nor_nand_lc_rc(a, b);
}

//----//

// node_029_ci_mni_or_nand.js

// Node 29: Intersection of Vertical Pink (CI/MNI) and Horizontal Green (OR/NAND)
function node_029_ci_mni_or_nand(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (CI(a, b) == 1 && NAND(a, b) == 1 && MNI(a, b) == 0 && AND(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N029(a, b)
{
    return node_029_ci_mni_or_nand(a, b);
}

//----//

// node_030_mi_mni_or_nand.js

// Node 30: Intersection of Diagonal Pink (MI/MNI) and Horizontal Green (OR/NAND)
function node_030_mi_mni_or_nand(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (MNI(a, b) == 1 && NAND(a, b) == 1 && MI(a, b) == 0 && AND(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N030(a, b)
{
    return node_030_mi_mni_or_nand(a, b);
}

//----//

// node_031_tau_con_or_nand.js

// Node 31: Intersection of Vertical Cyan (Tautology/Contradiction) and Horizontal Green (OR/NAND)
function node_031_tau_con_or_nand(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (TAU(a, b) == 1 && OR(a, b) == 1 && CON(a, b) == 0 && NOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N031(a, b)
{
    return node_031_tau_con_or_nand(a, b);
}

//----//

// node_032_ci_cni_or_nand.js

// Node 32: Intersection of Diagonal Pink (CI/CNI) and Horizontal Green (OR/NAND)
function node_032_ci_cni_or_nand(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (CI(a, b) == 1 && NAND(a, b) == 1 && CNI(a, b) == 0 && AND(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N032(a, b)
{
    return node_032_ci_cni_or_nand(a, b);
}

//----//

// node_033_mi_cni_or_nand.js

// Node 33: Intersection of Vertical Pink (MI/CNI) and Horizontal Green (OR/NAND)
function node_033_mi_cni_or_nand(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // MI is grounded by CNI (Tension Wire opposite). OR is grounded by NOR (Mirror Wire true void).
    if (MI(a, b) == 1 && OR(a, b) == 1 && CNI(a, b) == 0 && NOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N033(a, b)
{
    return node_033_mi_cni_or_nand(a, b);
}

//----//

// node_034_and_or_rc_lc.js

// Node 34: Intersection of Vertical Green (AND/OR) and Horizontal Orange (RC/LC)
function node_034_and_or_rc_lc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // AND is grounded by NAND (Mirror Wire true void). LC is grounded by LP (its exact mathematical opposite).
    if (AND(a, b) == 1 && LC(a, b) == 1 && NAND(a, b) == 0 && LP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N034(a, b)
{
    return node_034_and_or_rc_lc(a, b);
}

//----//

// node_035_and_or_rp_rc.js

// Node 35: Intersection of Vertical Green (AND/OR) and Diagonal Orange (RP/RC)
function node_035_and_or_rp_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // AND is grounded by NAND (Mirror Wire true void). RP is grounded by RC (Tension Wire opposite).
    if (AND(a, b) == 1 && RP(a, b) == 1 && NAND(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N035(a, b)
{
    return node_035_and_or_rp_rc(a, b);
}

//----//

// node_036_and_or_xor_xnor.js

// Node 36: Intersection of Vertical Green (AND/OR) and Horizontal Cyan (XOR/XNOR)
function node_036_and_or_xor_xnor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // AND is grounded by NAND (Mirror Wire true void). XOR is grounded by XNOR (Tension Wire opposite).
    if (AND(a, b) == 1 && XOR(a, b) == 1 && NAND(a, b) == 0 && XNOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N036(a, b)
{
    return node_036_and_or_xor_xnor(a, b);
}

//----//

// node_037_and_or_lp_lc.js

// Node 37: Intersection of Vertical Green (AND/OR) and Diagonal Orange (LP/LC)
function node_037_and_or_lp_lc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (AND(a, b) == 1 && LP(a, b) == 1 && OR(a, b) == 0 && LC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N037(a, b)
{
    return node_037_and_or_lp_lc(a, b);
}

//----//

// node_038_lp_rp_and_or.js

// Node 038: Intersection of Horizontal Orange (LP/RP) and Vertical Green (AND/OR)
function node_038_lp_rp_and_or(a, b)
{
    // 1. Horizontal Source | 2. Vertical Source | 3. Horizontal Ground | 4. Vertical Ground
    if (LP(a, b) == 1 && AND(a, b) == 1 && RP(a, b) == 0 && OR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N038(a, b)
{
    return node_038_lp_rp_and_or(a, b);
}

//----//

// node_039_mi_cni_and_nor.js

// Node 39: mi_cni_and_nor
function node_039_mi_cni_and_nor(a, b)
{
    // 1. Horizontal Source | 2. Vertical Source | 3. Horizontal Ground | 4. Vertical Ground
    if (AND(a, b) == 1 && MI(a, b) == 1 && NOR(a, b) == 0 && CNI(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N039(a, b)
{
    return node_039_mi_cni_and_nor(a, b);
}

//----//

// node_040_mi_mni_and_nor.js

// Node 40: Intersection of Diagonal Pink (MI/MNI) and Horizontal Green (AND/NOR)
function node_040_mi_mni_and_nor(a, b)
{
    // 1. Horizontal Source | 2. Diagonal Source | 3. Horizontal Ground | 4. Diagonal Ground
    if (AND(a, b) == 1 && MI(a, b) == 1 && NOR(a, b) == 0 && MNI(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N040(a, b)
{
    return node_040_mi_mni_and_nor(a, b);
}

//----//

// node_041_tau_con_lp_rp.js

// Node 41: Intersection of Vertical Cyan (Tautology/Contradiction) and Horizontal Orange (LP/RP)
function node_041_tau_con_lp_rp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // We ground TAU with CON. We ground LP with LC (its true mathematical opposite).
    if (TAU(a, b) == 1 && LP(a, b) == 1 && CON(a, b) == 0 && LC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N041(a, b)
{
    return node_041_tau_con_lp_rp(a, b);
}

//----//

// node_042_ci_cni_rp_lp.js

// Node 42: Intersection of Pink Diagonal (CI/CNI) and Orange Horizontal (RP/LP)
function node_042_ci_cni_rp_lp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // We ground CI with CNI. We ground RP with RC (its true mathematical opposite).
    if (CI(a, b) == 1 && RP(a, b) == 1 && CNI(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N042(a, b)
{
    return node_042_ci_cni_rp_lp(a, b);
}

//----//

// node_043_nor_or_ci_mni_rp_lp.js

// Node 43: Intersection of Vertical Pink (CI/MNI), Diagonal Green (NOR/OR), and Horizontal Orange (RP/LP)
function node_043_nor_or_ci_mni_rp_lp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (NOR(a, b) == 1 && CI(a, b) == 1 && RP(a, b) == 1 && OR(a, b) == 0 && MNI(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N043(a, b)
{
    return node_043_nor_or_ci_mni_rp_lp(a, b);
}

//----//

// node_044_ci_mni_rp_rc.js

// Node 44: Intersection of Vertical Pink (CI/MNI) and Diagonal Orange (RP/RC)
function node_044_ci_mni_rp_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (CI(a, b) == 1 && RP(a, b) == 1 && MNI(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N044(a, b)
{
    return node_044_ci_mni_rp_rc(a, b);
}

//----//

// node_045_ci_mni_xnor_xor.js

// Node 45: Intersection of Vertical Pink (CI/MNI) and Horizontal Cyan (XNOR/XOR)
function node_045_ci_mni_xnor_xor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // CI is grounded by MNI (Tension). XNOR is grounded by XOR (Tension).
    if (CI(a, b) == 1 && XNOR(a, b) == 1 && MNI(a, b) == 0 && XOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N045(a, b)
{
    return node_045_ci_mni_xnor_xor(a, b);
}

//----//

// node_046_ci_mni_lc_lp.js

// Node 46: Intersection of Vertical Pink (CI/MNI) and Diagonal Orange (LC/LP)
function node_046_ci_mni_lc_lp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (CI(a, b) == 1 && LP(a, b) == 1 && MNI(a, b) == 0 && LC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N046(a, b)
{
    return node_046_ci_mni_lc_lp(a, b);
}

//----//

// node_047_and_nand_ci_mni_lc_rc.js

// Node 47: Intersection of Vertical Pink (CI/MNI), Horizontal Orange (LC/RC), and Diagonal Green (NAND/AND)
function node_047_and_nand_ci_mni_lc_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // NAND is grounded by AND (Tension). CI is grounded by MNI (Tension). RC is grounded by RP (Mirror Wire true void).
    if (NAND(a, b) == 1 && CI(a, b) == 1 && RC(a, b) == 1 && AND(a, b) == 0 && MNI(a, b) == 0 && RP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N047(a, b)
{
    return node_047_and_nand_ci_mni_lc_rc(a, b);
}

//----//

// node_048_mi_mni_lc_rc.js

// Node 48: Intersection of Diagonal Pink (MI/MNI) and Horizontal Orange (LC/RC)
function node_048_mi_mni_lc_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // MNI is grounded by MI (Tension). RC is grounded by RP (Mirror Wire true void).
    if (MNI(a, b) == 1 && RC(a, b) == 1 && MI(a, b) == 0 && RP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N048(a, b)
{
    return node_048_mi_mni_lc_rc(a, b);
}

//----//

// node_049_tau_con_lc_rc.js

// Node 49: Intersection of Vertical Cyan (Tautology/Contradiction) and Horizontal Orange (LC/RC)
function node_049_tau_con_lc_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (TAU(a, b) == 1 && LC(a, b) == 1 && CON(a, b) == 0 && LP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N049(a, b)
{
    return node_049_tau_con_lc_rc(a, b);
}

//----//

// node_050_ci_cni_rc_lc.js

// Node 50: Intersection of Diagonal Pink (CI/CNI) and Horizontal Orange (RC/LC)
function node_050_ci_cni_rc_lc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // CI is grounded by CNI (Tension). RC is grounded by RP (Mirror Wire true void).
    if (CI(a, b) == 1 && RC(a, b) == 1 && CNI(a, b) == 0 && RP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N050(a, b)
{
    return node_050_ci_cni_rc_lc(a, b);
}

//----//

// node_051_nor_or_mi_cni_lc_rc.js

// Node 51: Intersection of Vertical Pink (MI/CNI), Horizontal Orange (LC/RC), and Diagonal Green (NOR/OR)
function node_051_nor_or_mi_cni_lc_rc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // MI is grounded by CNI (Tension). NOR is grounded by OR (Tension). LC is grounded by LP (Mirror Wire true void).
    if (NOR(a, b) == 1 && MI(a, b) == 1 && LC(a, b) == 1 && OR(a, b) == 0 && CNI(a, b) == 0 && LP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N051(a, b)
{
    return node_051_nor_or_mi_cni_lc_rc(a, b);
}

//----//

// node_052_mi_cni_rc_rp.js

// Node 52: Intersection of Vertical Pink (MI/CNI) and Diagonal Orange (RC/RP)
function node_052_mi_cni_rc_rp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (MI(a, b) == 1 && RP(a, b) == 1 && CNI(a, b) == 0 && RC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N052(a, b)
{
    return node_052_mi_cni_rc_rp(a, b);
}

//----//

// node_053_mi_cni_xor_xnor.js

// Node 53: Intersection of Vertical Pink (MI/CNI) and Horizontal Cyan (XOR/XNOR)
function node_053_mi_cni_xor_xnor(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (MI(a, b) == 1 && XOR(a, b) == 1 && CNI(a, b) == 0 && XNOR(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N053(a, b)
{
    return node_053_mi_cni_xor_xnor(a, b);
}

//----//

// node_054_mi_cni_lp_lc.js

// Node 54: Intersection of Vertical Pink (MI/CNI) and Diagonal Orange (LP/LC)
function node_054_mi_cni_lp_lc(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    if (MI(a, b) == 1 && LP(a, b) == 1 && CNI(a, b) == 0 && LC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N054(a, b)
{
    return node_054_mi_cni_lp_lc(a, b);
}

//----//

// node_055_and_nand_mi_cni_lp_rp.js

// Node 55: Intersection of Vertical Pink (MI/CNI), Horizontal Orange (LP/RP), and Green (AND/NAND)
function node_055_and_nand_mi_cni_lp_rp(a, b)
{
    // 1. Sources (High Potential) | 2. Grounds (Zero Potential)
    if (AND(a, b) == 1 && MI(a, b) == 1 && LP(a, b) == 1 && NAND(a, b) == 0 && CNI(a, b) == 0 && RP(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N055(a, b)
{
    return node_055_and_nand_mi_cni_lp_rp(a, b);
}

//----//

// node_056_mi_mni_lp_rp.js

// Node 56: Intersection of Pink Diagonal (MI/MNI) and Orange Horizontal (LP/RP)
function node_056_mi_mni_lp_rp(a, b)
{
    // 1. Sources (High Potential) | 2. True Voids (Zero Potential Grounds)
    // We ground MI with MNI. We ground LP with LC (its true mathematical opposite).
    if (MI(a, b) == 1 && LP(a, b) == 1 && MNI(a, b) == 0 && LC(a, b) == 0)
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

function N056(a, b)
{
    return node_056_mi_mni_lp_rp(a, b);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

