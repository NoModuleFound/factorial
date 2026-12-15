---
title: Data types
url: https://wiki.factorio.com/Data_types
categories: Technical
---

This page describes common binary data types used by Factorio, and most modern-day computer applications, internally.

## Properties

### Endianness

All data stored in computers are stored in a single, small unit of data called a "byte". Larger units of data are split into multiple bytes. The order in which sequential bytes are assembled together to form a larger unit of data is referred to as its "endianness". All data saved locally by Factorio is stored in "little"-endian format (because Intel processors are little-endian and Apple Silicon, though it supports big-endian mode, defaults to little-endian). All data transferred over the network by Factorio is done in "big"-endian format (the standard for network stuffs, so much so that it's often referred to as "network"-endian). (Please correct any of this if I'm wrong!) For more information about endianness, please see the Wikipedia entry.

### Signedness

Another property of multi-byte data types is its signedness. Please see the Wikipedia entry. Data types without a 'u-' prefix are signed, and those marked with a 'u-' prefixed are unsigned. Negative numbers are represented by two's complement, since that representation is used in the processors supported by Factorio.

### Space-optimized

Some integer values are save using a "space optimized" system where instead of always writing out the full multi-byte integer Factorio will check if the integer size is < 255 and if so a single unsigned byte is written. If the integer size is ≥ 255 the value 255 as an unsigned byte is written and then the full data type is written. This is mainly used when saving strings, arrays, and dictionaries because their size is almost always < 255 bytes and in those cases, it saves 3 bytes of space.

## Data Types

### bool

1 byte value. Considered True if and only if value equals 1, otherwise it is considered False.

### byte

1 byte long signed integer.

### unsigned byte

1 byte long unsigned integer.

### short

2 byte long signed integer.

### unsigned short

2 byte long unsigned integer.

### int

4 byte long signed integer.

### unsigned int

4 byte long unsigned integer.

### long

8 byte long signed integer.

### unsigned long

8 byte long unsigned integer.

### float

A 4 byte (32 bit) long floating point number stored in a special format with two fields - the number's exponent, and it's mantissa. This format is described by the 32-bit data type in IEEE 754.

### double

An 8 byte (64 bit) long floating point number stored in a special format with two fields - the number's exponent, and it's mantissa. This format is described by the 64-bit data type in IEEE 754.

### string

Strings in Factorio are stored Pascal-style – they're a variable length data type with two fields: an unsigned int describing how many bytes long the string data is, and then the string data itself.

### array

array<element type>

Arrays are a container type. Like a string, they're prefixed with an unsigned int describing how many elements are in the array, followed by that many elements of the specified element type back to back.

### dict

dict<key type, value type>

Dictionaries (or "dict"s for short) are like arrays, but their elements consist of (key, value) pairs that map their key (usually a string, or a number) to their value. Just like arrays, they're prefixed with an unsigned int describing how many (key, value) pairs are in the dict, followed by that many (key, value) pairs.
Each key should be unique and only appear once. In a few esoteric languages, if a key is provided multiple times then only the last value is used – but in Factorio, assume any dict with multiple identical keys is malformed and error.

## See also

- Factorios Lua API documentation about its basic concepts, including builtin types
