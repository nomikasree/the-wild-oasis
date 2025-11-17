import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";
import UseAvatar from "../features/authentication/UseAvatar";
const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1.2rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);
  display: felx;
  gap: 2.4rem;
  align-items: center;
  justify-content: flex-end;
`;

function Header() {
  return (
    <StyledHeader>
      <UseAvatar />
      <HeaderMenu />
    </StyledHeader>
  );
}

export default Header;
