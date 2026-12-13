# Mobile ordering prototype

React Native ordering prototype with location and shop selection.

Follow MapScreen and Orders from the screen directory to inspect the location-to-order flow. Check package.json and the native SDK folders before building. Replace payment and map configuration with sandbox services first.

## Original project notes

# pimsteaRN66
### some ruby staffs: 
 -- export LDFLAGS="-L/usr/local/opt/ruby/lib"
 -- export CPPFLAGS="-I/usr/local/opt/ruby/include"
# IOSPIMS

## Configuration review branch

This branch removes tracked environment files and disables the old credential-bearing release example. The example environment file lists variable names only. Maps have empty keys and must be configured with a restricted client key for an authorized development build. Do not put payment passwords or release credentials in a mobile application. Move payment signing to a server before enabling checkout.

This is an intermediate cleanup. It does not erase Git history. Rotate old credentials, review native resources and test the app in staging before merging.
