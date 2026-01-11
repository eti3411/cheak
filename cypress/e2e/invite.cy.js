import InvitePage from '../pages/invite.page.js';

describe('Invite Page Test', () => {
  it('should load invite page correctly', () => {
    InvitePage.visit();
    InvitePage.checkElements(); 
  });
});