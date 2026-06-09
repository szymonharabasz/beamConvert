const mp = 938.272;
const mn = 939.566;

class Converter {

    constructor(Zp, Ap, Zt, At) {
        this.Zp = Zp;
        this.Ap = Ap;
        this.Zt = Zt;
        this.At = At;
        this.m_proj = (Zp * mp + (Ap - Zp) * mn);
        this.m_targ = (Zt * mp + (At - Zt) * mn);
    }

    Ekin_to_Eproj(Ekin) {
        return this.m_proj + Ekin * this.Ap;
    }

    Eproj_to_Ekin(Eproj) {
        return (Eproj - this.m_proj) / this.Ap;
    }

    Eproj_to_sqrt_sNN(Eproj) {
        return Math.sqrt(this.m_proj * this.m_proj / (this.Ap * this.Ap) + this.m_targ * this.m_targ / (this.At * this.At) + 2 * Eproj * this.m_targ / (this.Ap * this.At));
    }

    sqrt_sNN_to_Eproj(sqrt_sNN) {
        return (sqrt_sNN * sqrt_sNN - this.m_proj * this.m_proj / (this.Ap * this.Ap) - this.m_targ * this.m_targ / (this.At * this.At)) * (this.Ap * this.At) / (2 * this.m_targ);
    }

    Eproj_to_sqrt_s(Eproj) {
        return Math.sqrt(this.m_proj * this.m_proj + this.m_targ * this.m_targ + 2 * Eproj * this.m_targ);
    }

    sqrt_s_to_Eproj(sqrt_s) {
        return (sqrt_s * sqrt_s - this.m_proj * this.m_proj - this.m_targ * this.m_targ) / (2 * this.m_targ);
    }

    Eproj_to_Pproj(Eproj) {
        return Math.sqrt(Eproj * Eproj - this.m_proj * this.m_proj);
    }

    Pproj_to_Eproj(Pproj) {
        return Math.sqrt(Pproj * Pproj - this.m_proj * this.m_proj);
    }

    Pproj_to_betaCM(Pproj) {
        let Eproj = this.Pproj_to_Eproj(Pproj);
        return Pproj / (Eproj + this.m_targ)
    }

    betaCM_to_Pproj(betaCM) {
        let a = betaCM * betaCM - 1;
        let b = 2 * this.m_targ * betaCM * betaCM;
        let c = this.m_targ * this.m_targ * betaCM * betaCM + this.m_proj * this.m_proj;
        let delta = b * b - 4 * a * c;
        let solution = (-b + Math.sqrt(delta))/(2 * a);
        return solution;
    }

    betaCM_to_yCM(betaCM) {
        return Math.atanh(betaCM);
    }

    yCM_to_betaCM(yCN) {
        return Math.tanh(yCN);  
    }

}