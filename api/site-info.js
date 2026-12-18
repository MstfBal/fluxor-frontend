const siteInfo = {
  brand: 'fluxor',
  legalName: 'fluxor',
  website: 'https://fluxor-me.com',
  supportEmail: 'fluxorme@gmail.com',
  supportPhone: 'Available on request',
  address: 'Not publicly listed',
  pages: ['Home', 'About', 'Privacy Policy', 'Contact'],
};

export default function handler(req, res) {
  res.status(200).json(siteInfo);
}