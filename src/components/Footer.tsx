import { Car, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10 mt-auto">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5 text-primary" />
            <span className="font-display font-semibold">AutoAdvisor</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Unbiased recommendations. No dealer affiliations.</span>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AutoAdvisor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
